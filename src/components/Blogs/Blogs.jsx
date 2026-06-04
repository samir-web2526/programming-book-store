import videoFile from "../../../public/assets/VID-20250521-WA0000.mp4"; 
const Blogs = () => {
  return (
    <div className="mt-10">
      <div className="mx-4">
        <h1 className="text-3xl font-bold mb-4">কেন বই পড়ব?</h1>
        <p className="mb-6">
         📚বই আমাদের সেই বন্ধু, যে কথা কম বলে, কিন্তু জ্ঞান অনেক দেয়। 📖একটি ভালো বই তোমাকে এমন জায়গায় নিয়ে যেতে পারে, যেখানে তুমি কোনোদিন যাও নি। 🌟বই পড়া মানে নিজের চিন্তার দিগন্তকে প্রসারিত করা। 🧠যে যত বেশি বই পড়ে, সে তত গভীরভাবে জীবনকে বোঝে। 💬বইয়ের পাতায় লুকিয়ে থাকে জগৎ জয়ের চাবিকাঠি।
        </p>
      </div>
      <div>
        
        <div className="mx-4">
          <h1 className="font-bold text-3xl"> বই পড়া কেন গুরুত্বপূর্ণ?</h1>
          <br />
          <p>
            ✅ জ্ঞান অর্জনের শ্রেষ্ঠ উপায় বই মানুষের চিন্তা ও অভিজ্ঞতার
            ভান্ডার। বই পড়লে আমরা বিভিন্ন বিষয়ে গভীর জ্ঞান লাভ করি যা আমাদের
            জীবনকে সমৃদ্ধ করে। 🧠 মস্তিষ্কের ব্যায়াম বই পড়া আমাদের মস্তিষ্ককে
            সক্রিয় রাখে। এটি মনোযোগ, বিশ্লেষণ ক্ষমতা ও স্মৃতিশক্তি বাড়াতে
            সাহায্য করে। 💬 ভাষা ও শব্দভান্ডার সমৃদ্ধ করে নিয়মিত বই পড়লে ভাষার
            জ্ঞান বাড়ে, নতুন শব্দ শেখা যায় এবং নিজেকে আরও স্পষ্টভাবে প্রকাশ
            করতে শেখা যায়। 🌍 চিন্তার জগৎ প্রসারিত করে বই পড়ার মাধ্যমে আমরা
            নানা সংস্কৃতি, মতাদর্শ ও জীবনের বিভিন্ন দৃষ্টিভঙ্গি জানতে পারি, যা
            আমাদের মানসিকতা উদার করে তোলে। 😌 মানসিক প্রশান্তি দেয় গল্প বা
            কবিতা পড়া মনকে শান্ত করে, চাপ ও উদ্বেগ কমাতে সাহায্য করে। 🎯
            একাগ্রতা ও ধৈর্য বাড়ায় বই পড়তে হলে মনোযোগ দিতে হয়। এটি ধীরে ধীরে
            আমাদের মনোসংযোগ বাড়াতে সাহায্য করে।
          </p>
        </div>
      </div>
      <div className="mx-4">
        <h1 className="font-bold text-3xl mt-6 mb-6">বই পড়ার উপকারিতা</h1>
        <video autoPlay muted loop className="w-96 rounded shadow-md">
          <source src={videoFile} type="video/mp4" />
        
        </video>
      </div>
      <div className="text-center mt-4">
        <button className="px-6 py-3 mb-6 font-bold text-white bg-green-400 hover:bg-blue-200 hover:text-black btn rounded-lg shadow-xl transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl active:translate-y-1 active:shadow-inner">See more....</button>
      </div>
    </div>
  );
};

export default Blogs;
