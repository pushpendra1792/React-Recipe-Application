const About = () => {
  return (
    <div className="w-full py-6 flex flex-col gap-10">
      {/* Page Header */}
      <div className="border-b border-gray-700 pb-4 text-left">
        <h1 className="text-4xl font-black text-white">About Recipe Nest</h1>
        <p className="text-gray-400 mt-2 text-sm md:text-base">
          Learn about our mission to make cooking, sharing, and cataloging recipes simple.
        </p>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
        <div className="flex flex-col gap-5 bg-gray-700/20 border border-gray-700 p-8 rounded-2xl text-left">
          <h2 className="text-2xl font-bold text-amber-400">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            Recipe Nest was built with a simple goal: to remove the friction from recording and publishing recipes. Whether you want to preserve your grandmother's secret marinara sauce or share your latest culinary experiment with a broader community, we provide a clean, clutter-free space to build your collection.
          </p>
          <p className="text-gray-300 leading-relaxed text-sm md:text-base">
            With instant local updates, responsive category filtering, and direct creation and modification tools, keeping your digital recipe book has never been this straightforward.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-gray-700/20 border border-gray-700 p-8 rounded-2xl text-left">
          <h2 className="text-2xl font-bold text-white mb-2">Core Features</h2>
          
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div>
                <h4 className="font-semibold text-white">Full CRUD Operations</h4>
                <p className="text-gray-400 text-sm mt-0.5">Add, modify, view, or remove any recipe instantly with immediate local feedback.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div>
                <h4 className="font-semibold text-white">Clean Categories</h4>
                <p className="text-gray-400 text-sm mt-0.5">Filter by Breakfast, Lunch, Supper, or Dinner to find the exact meal context you need.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div>
                <h4 className="font-semibold text-white">External Syncing</h4>
                <p className="text-gray-400 text-sm mt-0.5">Fetch additional pre-made recipes dynamically from dummy data repositories with one click.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
