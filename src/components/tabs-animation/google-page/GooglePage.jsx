
import "./GooglePage.css";
import { getAssetPath } from "../../../utils/assets";

const GooglePage = () => {
  const suggestions = [
    "Kth largest element in an array solution",
    "Kth largest element in an array leetcode solve",
    "Kth largest element in an array use priority queue",
    "Kth largest element in an array use without sorting",
  ];

  return (
    <div
      className="search-container"
      aria-hidden="true"
      tabIndex={-1}
      role="presentation"
    >
      <div className="search-wrapper">
        <h1 className="google-logo">Google</h1>

        <div className="search-box-wrapper">
          <div className="search-box-container">
            <div className="search-box">
              <div className="google-icon">
                <img
                  src={getAssetPath("assets/images/google-icon.svg")}
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>
              <input
                type="text"
                className="search-input"
                placeholder="Search.."
                value=""
                disabled
                aria-hidden="true"
                tabIndex={-1}
              />
              <div className="search-icon">
                <img
                  src={getAssetPath("assets/images/search-icon.svg")}
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                  tabIndex={-1}
                />
              </div>
            </div>

            <div className="suggestions-dropdown">
              <div className="suggestions-divider" />
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="suggestion-item"
                  aria-hidden="true"
                  tabIndex={-1}
                >
                  <div className="suggestion-icon">
                    <img
                      src={getAssetPath("assets/images/search-icon.svg")}
                      alt=""
                      width={15}
                      height={15}
                      aria-hidden="true"
                      tabIndex={-1}
                    />
                  </div>
                  <span className="suggestion-text">{suggestion}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { GooglePage };
