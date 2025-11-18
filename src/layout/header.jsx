import { useState } from "react";
import { ChevronDown, User } from "lucide-react";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <header className="w-full bg-white shadow-sm rounded-4xl mx-auto fixed top-4 left-0 right-0 z-50 max-w-[1440px]">
      <div className="mx-auto px-6 flex items-center justify-between h-14">

        {/* Logo */}
        <div className="flex items-center gap-2 text-2xl font-semibold">
          <div className="w-8 h-8 rounded-full bg-black/80 flex items-center justify-center text-white">
            <span className="text-lg">a</span>
          </div>
          ada
        </div>

        {/* Nav Items */}
        <nav className="flex items-center gap-8 text-gray-700">

          {/* PLATFORM DROPDOWN WITH MEGA MENU */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("platform")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 cursor-pointer hover:text-black font-medium py-4">
              Platform <ChevronDown size={16} />
            </button>

            {openMenu === "platform" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-[650px] bg-white shadow-xl rounded-2xl p-6 flex gap-10">

                  {/* LEFT SIDE BLOCKS */}
                  <div className="flex flex-col gap-6 w-1/2">

                    <div className="flex gap-4 items-start cursor-pointer hover:opacity-80">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-300 to-blue-300"></div>
                      <div>
                        <h3 className="font-semibold text-lg">Overview</h3>
                        <p className="text-sm text-gray-600">
                          Measure, test, coach, and extend your AI agent at scale
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start cursor-pointer hover:opacity-80">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-300 to-blue-300"></div>
                      <div>
                        <h3 className="font-semibold text-lg">Integrations</h3>
                        <p className="text-sm text-gray-600">
                          Connect systems across channels and languages
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start cursor-pointer hover:opacity-80">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-300 to-gray-300"></div>
                      <div>
                        <h3 className="font-semibold text-lg">Trust & Safety</h3>
                        <p className="text-sm text-gray-600">
                          Scale enterprise AI with confidence
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT SIDE */}
                  <div className="flex flex-col w-1/2">
                    <h3 className="text-gray-500 font-semibold mb-2">Products</h3>
                    <ul className="flex flex-col gap-2">
                      <li className="hover:text-blue-600 cursor-pointer">Messaging</li>
                      <li className="hover:text-blue-600 cursor-pointer">Voice</li>
                      <li className="hover:text-blue-600 cursor-pointer">Email</li>
                    </ul>

                    <h3 className="text-gray-500 font-semibold mt-6 mb-2">Optimize</h3>
                    <ul className="flex flex-col gap-2">
                      <li className="hover:text-blue-600 cursor-pointer">Playbooks</li>
                    </ul>
                  </div>

                </div>
              </div>
            )}
          </div>

          {/* INDUSTRIES DROPDOWN */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenMenu("industries")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 hover:text-black py-4">
              Industries <ChevronDown size={16} />
            </button>

            {openMenu === "industries" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="bg-white shadow-md rounded-md p-4 w-40">
                  <p className="cursor-pointer hover:text-blue-500 py-1">Banking</p>
                  <p className="cursor-pointer hover:text-blue-500 py-1">E-commerce</p>
                  <p className="cursor-pointer hover:text-blue-500 py-1">Healthcare</p>
                </div>
              </div>
            )}
          </div>

          {/* CUSTOMERS DROPDOWN */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenMenu("customers")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 hover:text-black py-4">
              Customers <ChevronDown size={16} />
            </button>

            {openMenu === "customers" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="bg-white shadow-md rounded-md p-4 w-40">
                  <p className="cursor-pointer hover:text-blue-500 py-1">Case Studies</p>
                  <p className="cursor-pointer hover:text-blue-500 py-1">Reviews</p>
                </div>
              </div>
            )}
          </div>

          {/* RESOURCES DROPDOWN */}
          <div 
            className="relative"
            onMouseEnter={() => setOpenMenu("resources")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button className="flex items-center gap-1 hover:text-black py-4">
              Resources <ChevronDown size={16} />
            </button>

            {openMenu === "resources" && (
              <div className="absolute left-0 top-full pt-2">
                <div className="bg-white shadow-md rounded-md p-4 w-40">
                  <p className="cursor-pointer hover:text-blue-500 py-1">Blog</p>
                  <p className="cursor-pointer hover:text-blue-500 py-1">Docs</p>
                </div>
              </div>
            )}
          </div>

          <button className="hover:text-black py-4">Pricing</button>
        </nav>

        {/* Right Buttons */}
        <div className="flex items-center gap-4">
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
            <User size={20} />
          </button>

          <button className="bg-blue-300 cursor-pointer text-black px-6 py-1 rounded-full flex items-center gap-2 font-normal group">
            Consult an expert <span class="bg-black rounded-[10rem] text-white px-3 text-[1.25rem] py-1 
            transition-transform duration-500 group-hover:scale-110">
            →
        </span>
          </button>
        </div>
      </div>
    </header>
  );
}