import { navItems } from "../../Mock/data";
import {Fragment} from "react";

const Nav = () => {
  return (
    <nav className="nav">

      {navItems.map((item, index) => {

        // ----------- Links -----------
        if (item.type === "link") {
          return (
            <a href={item.href} key={index}>
              {item.contentText}
            </a>
          );
        }
        
        // ----------- Buttons -----------
        else if (item.type === "button") {
          return (
            <Fragment key={index}>
              <button className={item.className} key={index}>
                <span>{item.contentText}</span>
                <img src={item.imgSrc} alt={item.imgAlt} />

                {/* ----------- Resources Items ----------- */}
                <div className={item.resourcesItemsClassNames}>

                  {item.resourcesItems.map((resourcesItem, index) => {
                    return (
                      <a href={resourcesItem.href} key={index}>
                        {resourcesItem.contentText}
                      </a>
                    );
                  })}

                </div>
              </button>
            </Fragment>
          );
        }
      })}
    </nav>
  );
};

export default Nav;
