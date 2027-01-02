// Creates a staff login for /dashboard, or gives an existing user access.
// Run: node --env-file=.env.local scripts/add-staff.mjs
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { createClient } from "@supabase/supabase-js";

const minPasswordLength = 12;
let isHidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!isHidden) {
      process.stdout.write(chunk);
    }

    done();
  },
});
const prompt = createInterface({ input: process.stdin, output, terminal: true });

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    isHidden = hidden;
    prompt.question("", (answer) => {
      isHidden = false;

      if (hidden) {
        process.stdout.write("\n");
      }

      resolve(answer.trim());
    });
  });
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});
const email = (await ask("Email: ")).toLowerCase();
const password = await ask(`Password (at least ${minPasswordLength} characters, not shown): `, { hidden: true });
const repeated = await ask("Password again: ", { hidden: true });

prompt.close();

if (password.length < minPasswordLength || password !== repeated) {
  console.error("The password is too short, or the two entries differ. Nothing was changed.");
  process.exit(1);
}

const { data, error } = await supabase.auth.admin.createUser({ email, email_confirm: true, password });
let userId = data.user?.id;

if (error?.code === "email_exists") {
  const { data: list } = await supabase.auth.admin.listUsers({ perPage: 1000 });

  userId = list.users.find((user) => user.email === email)?.id;
  console.log("This user already exists. The password was not changed.");
} else if (error) {
  console.error(`Could not create the user: ${error.message}`);
  process.exit(1);
}

const { error: staffError } = await supabase.from("staff").upsert({ user_id: userId });

if (staffError) {
  console.error(`Could not give access: ${staffError.message}`);
  process.exit(1);
}

console.log(`Done. ${email} can now sign in at /login`);
