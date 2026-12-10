const Contact = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-[#542900] mb-4">Contact us</h1>
      <form className="flex flex-col items-start">
        <input
          type="text"
          name="name"
          className="border border-black p-2 m-2"
          placeholder="name"
        />
        <textarea
          name="message"
          className="border border-black p-2 m-2"
          placeholder="message"
        />
        <button
          type="submit"
          className="p-2 m-2 border border-black bg-gray-50 rounded-2xl hover:border-black"
        >
          submit
        </button>
      </form>
    </div>
  );
};

export default Contact;