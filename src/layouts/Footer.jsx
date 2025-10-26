import { cssProperties } from "../utils/commonCssProperties";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 mt-12"
    
     style={{
        width: `calc(100% - ${cssProperties?.drawerWidth}px)`,
        marginLeft: `${cssProperties?.drawerWidth}px`,
        // height: `${cssProperties?.headerHight}px`,
        // backgroundColor: `${cssProperties?.backgroundcolor?.white}`,
      }}
    >
      <hr />
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <a className="flex items-center">
              <img
                src="https://play-lh.googleusercontent.com/_NYDMvdkuy3sPtWeBN7O7FbQ__0q0kmt52fwTMNgRHVFKjtY2eFp-LF0MBKGJ0SpQJY"
                className="h-8 me-3"
                alt="K-Mart Logo"
              />
              <span className="text-2xl font-semibold whitespace-nowrap dark:text-white">
                K - Mart
              </span>
            </a>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Resources
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">Flowbite</li>
                <li>Tailwind CSS</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Follow Us
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">GitHub</li>
                <li>Discord</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">
                Legal
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">Privacy Policy</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="my-6 border-gray-200 dark:border-gray-700" />
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          © 2024 K - Mart. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;