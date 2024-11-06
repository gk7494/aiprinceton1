const Footer = () => {
    const princetonOrange = "#F58025";
  
    return (
      <footer className="bg-black text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <p>Email: kw6487@princeton.edu</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
              <a href="#" className={`hover:text-[${princetonOrange}]`}>Twitter</a>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li>
                  <a href="/presentations" className={`hover:text-[${princetonOrange}]`}>
                    Past Presentations
                  </a>
                </li>
                <li>
                  <a href="/officers" className={`hover:text-[${princetonOrange}]`}>
                    Officers
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center text-gray-400">
            <p>© {new Date().getFullYear()} AI@Princeton. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;