import {submitAction} from "@/actions/forms";

export default function Home() {

  return (
    <div>
      <form action={submitAction}>
        <div>
          <label htmlFor="name">Name</label>
          <input className="bg-white text-black" type="text" id="name" name="name" />
        </div>
        <div>
          <label htmlFor="address">Address</label>
          <input className="bg-white text-black" type="text" id="address" name="address" />
        </div>
        <div>
          <button>Submit</button>
        </div>
      </form>
    </div>
  );
}
