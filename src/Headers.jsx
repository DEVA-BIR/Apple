import React from "react"
import logo from './cop/images/icons/logo.png'
import search from './cop/images/icons/search-icon.png'
import cart from'./cop/images/icons/cart.png'
function Headers() {
  return (
    <div>
      <header className="header-wrapper">
			<div className="internal-wrapper"> 
				<div className="header-links-wrapper">
					<ul>
						
						<li className="logo-link"><a href="/"><img src={logo} /></a></li>
						<li><a href="/store">Store </a></li>
						<li><a href="/Mac">Mac</a></li>
						<li><a href="/iphone">iphone</a></li>
						<li><a href="/ipad">ipad</a></li>
						<li><a href="/watch">watch</a></li>
						<li><a href="/tv">TV & home</a></li>
						<li><a href="/Music">Music</a></li>
						<li><a href="/Support">Support</a></li>
                        <li><a href="/Entertainment">Entertainment </a></li>
						<li><a href="/Accessories">Accessories</a></li>
						<li><a href="/AirPods">AirPods</a></li>
						<li><a href="/vision">vision</a></li>
						<li className="search-link"><a href="/search/"><img src={search} /></a></li>
						<li className="cart-link"><a  href="/cart/"><img src={cart} /></a></li>
					</ul>					
				</div>
			</div>
		</header>
    </div>
  );
}

export default Headers;