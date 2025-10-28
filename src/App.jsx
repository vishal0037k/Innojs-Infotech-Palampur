import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Nav from "./COMPONENTS/NAVBAR/Nav";

// import your pages
import Tutorials from "./PAGES/TUTORIALS/Tutorials";
import Exercises from "./PAGES/EXERCISES/Exercises";
import Services from "./PAGES/SERVICES/Services";
import Teachers from "./PAGES/TEACHERS/Teachers";
import Roadmap from "./PAGES/ROADMAP/Roadmap";
import Upgrade from "./PAGES/UPGRADE/Upgrade";
import Certified from "./PAGES/CERTIFIED/Certified";
import Theme from "./PAGES/THEME/Theme";

// ✅ HTML pages
import HtmlHome from "./DATA-PAGES/HTML/HtmlHome";
import Introduction from "./DATA-PAGES/HTML/HtmlIntroduction";
import Tags from "./DATA-PAGES/HTML/HtmlTags";
import HtmlElements from "./DATA-PAGES/HTML/HtmlElements";
import Attributes from "./DATA-PAGES/HTML/HtmlAttributes";
import HtmlImages from "./DATA-PAGES/HTML/HtmlImages";
import HtmlVideos from "./DATA-PAGES/HTML/HtmlVideos";
import HtmlAudio from "./DATA-PAGES/HTML/HtmlAudio";
import HtmlDropdown from "./DATA-PAGES/HTML/HtmlDropdown";
import HtmlList from "./DATA-PAGES/HTML/HtmlList";
import HtmlTable from "./DATA-PAGES/HTML/HtmlTable";
import HtmlForms from "./DATA-PAGES/HTML/HtmlForms";
import HtmlComments from "./DATA-PAGES/HTML/HtmlComments";
import HtmlSymbols from "./DATA-PAGES/HTML/HymlSymbols";
import HtmlEmojis from "./DATA-PAGES/HTML/HtmlEmojis";


// ✅ CSS pages
import CssHome from "./DATA-PAGES/CSS/CssHome";
import CssIntroduction from "./DATA-PAGES/CSS/CssIntroduction";
import CssSyntax from "./DATA-PAGES/CSS/CssSyntax";
import CssSelector from "./DATA-PAGES/CSS/CssSelector";
import CssColors from "./DATA-PAGES/CSS/CssColors";
import CssBackgrounds from "./DATA-PAGES/CSS/CssBackgrounds";
import CssBorders from "./DATA-PAGES/CSS/CssBorders";
import CssMargins from "./DATA-PAGES/CSS/CssMargins";
import CssPadding from "./DATA-PAGES/CSS/CssPadding";
import CssFonts from "./DATA-PAGES/CSS/CssFonts";
import CssText from "./DATA-PAGES/CSS/CssText";
import CssLinks from "./DATA-PAGES/CSS/CssLinks";
import CssLists from "./DATA-PAGES/CSS/CssLists";
import CssTables from "./DATA-PAGES/CSS/CssTables";
import CssDisplay from "./DATA-PAGES/CSS/CssDisplay";
import CssMaxWidth from "./DATA-PAGES/CSS/CssMaxWidth";
import CssPositions from "./DATA-PAGES/CSS/CssPosition";
import CssZindex from "./DATA-PAGES/CSS/CssZindex";
import CssOverflow from "./DATA-PAGES/CSS/CssOverflow";
import CssFloat from "./DATA-PAGES/CSS/CssFloat";
import CssInlineBlock from "./DATA-PAGES/CSS/CssInlineBlock";
import CssAlign from "./DATA-PAGES/CSS/CssAlign";
import CssCombinators from "./DATA-PAGES/CSS/CssCombinators";
import CssPseudoClasses from "./DATA-PAGES/CSS/cssPseudoClasses";
import CssPseudoElements from "./DATA-PAGES/CSS/CssPseudoElements";
import CssOpacity from "./DATA-PAGES/CSS/cssOpacity";
import CssNavbar from "./DATA-PAGES/CSS/CssNavbar";
import CssDropdowns from "./DATA-PAGES/CSS/CssDropdowns";
import CssImageGallery from "./DATA-PAGES/CSS/CssImageGallery";
import CssAttributeSelector from "./DATA-PAGES/CSS/CssAttributeSelector";
import CssForms from "./DATA-PAGES/CSS/CssForms";
import CssWebsiteLayout from "./DATA-PAGES/CSS/CssWebsiteLayout";
import CssRoundedCorners from "./DATA-PAGES/CSS/CssRoundedCorners";
import CssBorderImages from "./DATA-PAGES/CSS/CssBorderImages";
import CssGradients from "./DATA-PAGES/CSS/CssGradients";
import CssShadowEffects from "./DATA-PAGES/CSS/CssShadowEffects";
import CssTwodTransform from "./DATA-PAGES/CSS/CssTwodTransform";
import CssThreedTransform from "./DATA-PAGES/CSS/CssThreedTransform";
import CssTransition from "./DATA-PAGES/CSS/CssTransition";
import CssAnimation from "./DATA-PAGES/CSS/CssAnimation";
import CssTooltip from "./DATA-PAGES/CSS/CssTooltip";
import CssObjectFit from "./DATA-PAGES/CSS/CssObjectFit";
import CssMasking from "./DATA-PAGES/CSS/CssMasking";
import CssButtons from "./DATA-PAGES/CSS/CssButtons";
import CssFlexBox from "./DATA-PAGES/CSS/CssFlexBox";
import CssGrid from "./DATA-PAGES/CSS/CssGrid";
import CssResponsive from "./DATA-PAGES/CSS/CssResponsive";
import CssMediaQueries from "./DATA-PAGES/CSS/CssMediaQueries";

// ✅ JAVASCRIPT pages
import JavascriptHome from "./DATA-PAGES/JAVASCRIPT/JavascriptHome";
import JsIntro from "./DATA-PAGES/JAVASCRIPT/JsIntro";
import JsHistory from "./DATA-PAGES/JAVASCRIPT/JsHistory";
import JsValuesVariables from "./DATA-PAGES/JAVASCRIPT/JsValuesVariables";
import JsDatatypes from "./DATA-PAGES/JAVASCRIPT/JsDatatypes";
import JsExpressions from "./DATA-PAGES/JAVASCRIPT/JsExpressions";
import JsTypesOfOperators from "./DATA-PAGES/JAVASCRIPT/JsTypesOfOperators";
import JsControlStatementsLoops from "./DATA-PAGES/JAVASCRIPT/JsControlStatementsLoops";
import JsFunction from "./DATA-PAGES/JAVASCRIPT/JsFunction";
import JsKeywords from "./DATA-PAGES/JAVASCRIPT/JsKeywords";
import JsArrowFn from "./DATA-PAGES/JAVASCRIPT/JsArrowFn";
import JsArrays from "./DATA-PAGES/JAVASCRIPT/JsArrays";
import JsArrAccessModify from "./DATA-PAGES/JAVASCRIPT/JsArrAccessModify";
import JsArrayLoops from "./DATA-PAGES/JAVASCRIPT/JsArrayLoops";
import JsArrSearch from "./DATA-PAGES/JAVASCRIPT/JsArrSearch";
import JsStrings from "./DATA-PAGES/JAVASCRIPT/JsStrings";
import JsBom from "./DATA-PAGES/JAVASCRIPT/JsBom";
import JsStringMethod from "./DATA-PAGES/JAVASCRIPT/JsStringMethod";
import JsDom from "./DATA-PAGES/JAVASCRIPT/JsDom";
import JsMathFormula from "./DATA-PAGES/JAVASCRIPT/JsMathFormula";
import JsEvents from "./DATA-PAGES/JAVASCRIPT/JsEvents";
import JsInputCall from "./DATA-PAGES/JAVASCRIPT/JsInputCall";
import JsLocalStorage from "./DATA-PAGES/JAVASCRIPT/JsLocalStorage";
import JsSessionStorage from "./DATA-PAGES/JAVASCRIPT/JsSessionStorage";
import JsJson from "./DATA-PAGES/JAVASCRIPT/JsJson";
import JsDateTime from "./DATA-PAGES/JAVASCRIPT/JsDateTime";
import JsTimeEvent from "./DATA-PAGES/JAVASCRIPT/JsTimeEvent";
import JsObjects from "./DATA-PAGES/JAVASCRIPT/JsObjects";
import JsPromises from "./DATA-PAGES/JAVASCRIPT/JsPromises";
import JsSyncAsync from "./DATA-PAGES/JAVASCRIPT/JsSyncAsync";
import JsCallbackHell from "./DATA-PAGES/JAVASCRIPT/JsCallbackHell";
import JsRemaining from "./DATA-PAGES/JAVASCRIPT/JsRemaining";
import JsApiFetching from "./DATA-PAGES/JAVASCRIPT/JsApiFetching";
import JsWorking from "./DATA-PAGES/JAVASCRIPT/JsWorking";

// SQL - Pages //
import SqlHome from "./DATA-PAGES/SQL/SqlHome";
import SqlIntro from "./DATA-PAGES/SQL/Sql-intro";
import SqlInstallation from "./DATA-PAGES/SQL/SqlInstallation";
import SqlDatabases from "./DATA-PAGES/SQL/SqlDatabases";
import SqlTables from "./DATA-PAGES/SQL/SqlTables";
import SqlQueries from "./DATA-PAGES/SQL/SqlQueries";
import SqlInsert from "./DATA-PAGES/SQL/SqlInsert";
import SqlSelect from "./DATA-PAGES/SQL/SqlSelect";
import SqlUpdate from "./DATA-PAGES/SQL/SqlUpdate";
import SqlDelete from "./DATA-PAGES/SQL/SqlDelete";
import SqlWhereClause from "./DATA-PAGES/SQL/SqlWhereClause";
import SqlOrderBy from "./DATA-PAGES/SQL/SqlOrderBy.jsx";
import SqlGroupBy from "./DATA-PAGES/SQL/SqlGroupBy.jsx";
import SqlJoins from "./DATA-PAGES/SQL/SqlJoins.jsx";
import SqlSubQueries from "./DATA-PAGES/SQL/SqlSubQueries.jsx";
import SqlViews from "./DATA-PAGES/SQL/SqlViews.jsx";
import SqlIndexes from "./DATA-PAGES/SQL/SqlIndexes.jsx";
import SqlConstraints from "./DATA-PAGES/SQL/SqlConstraints.jsx";
import SqlFunctions from "./DATA-PAGES/SQL/SqlFunctions.jsx";
import SqlTriggers from "./DATA-PAGES/SQL/SqlTriggers.jsx";
import Home from "./PAGES/HERO/Home.jsx";


function App() {
  return (
    <Router>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tutorials" element={<Tutorials />} />
{/* ✅ HTML section */}
        <Route path="tutorials/html" element={<HtmlHome />} />
        <Route path="/html-introduction" element={<Introduction />} />
        <Route path="/html-tags" element={<Tags />} />
        <Route path="/html-elements" element={<HtmlElements />} />
        <Route path="/html-attributes" element={<Attributes />} />
        <Route path="/html-images" element={<HtmlImages />} />
        <Route path="/html-videos" element={<HtmlVideos />} />
        <Route path="/html-audio" element={<HtmlAudio />} />
        <Route path="/html-dropdown" element={<HtmlDropdown />} />
        <Route path="/html-list" element={<HtmlList />} />
        <Route path="/html-table" element={<HtmlTable />} />
        <Route path="/html-forms" element={<HtmlForms />} />
        <Route path="/html-comments" element={<HtmlComments />} />
        <Route path="/html-symbols" element={<HtmlSymbols />} />
        <Route path="/html-emojis" element={<HtmlEmojis />} />
{/* ✅ CSS section */}
 <Route path="tutorials/css" element={<CssHome />} />
 <Route path="/css-introduction" element={<CssIntroduction />} />
 <Route path="/css-syntax" element={<CssSyntax />} />
 <Route path="/css-selector" element={<CssSelector />} />
 <Route path="/css-colors" element={<CssColors />} />
 <Route path="/css-backgrounds" element={<CssBackgrounds />} />
 <Route path="/css-borders" element={<CssBorders />} />
 <Route path="/css-margins" element={<CssMargins />} />
 <Route path="/css-padding" element={<CssPadding />} />
 <Route path="/css-fonts" element={<CssFonts />} />
 <Route path="/css-text" element={<CssText />} />
 <Route path="/css-links" element={<CssLinks />} />
 <Route path="/css-lists" element={<CssLists />} />
 <Route path="/css-tables" element={<CssTables />} />
 <Route path="/css-displays" element={<CssDisplay />} />
 <Route path="/css-maxWidth" element={<CssMaxWidth />} />
 <Route path="/css-position" element={<CssPositions />} />
 <Route path="/css-zIndex" element={<CssZindex />} />
 <Route path="/css-overflow" element={<CssOverflow />} />
 <Route path="/css-float" element={<CssFloat />} />
 <Route path="/css-inline-block" element={<CssInlineBlock />} />
 <Route path="/css-align" element={<CssAlign />} />
 <Route path="/css-combinators" element={<CssCombinators />} />
 <Route path="/css-pseudo-classes" element={<CssPseudoClasses />} />
 <Route path="/css-pseudo-elements" element={<CssPseudoElements />} />
 <Route path="/css-opacity" element={<CssOpacity />} />
 <Route path="/css-navbar" element={<CssNavbar />} />
 <Route path="/css-dropdowns" element={<CssDropdowns />} />
 <Route path="/css-image-gallery" element={<CssImageGallery />} />
 <Route path="/css-attribute-selector" element={<CssAttributeSelector />} />
 <Route path="/css-forms" element={<CssForms />} />
 <Route path="/css-website-layout" element={<CssWebsiteLayout />} />
 <Route path="/css-rounded-corners" element={<CssRoundedCorners />} />
 <Route path="/css-border-images" element={<CssBorderImages />} />
 <Route path="/css-gradients" element={<CssGradients />} />
 <Route path="/css-shadow-effects" element={<CssShadowEffects />} />
 <Route path="/css-two-d-transform" element={<CssTwodTransform />} />
 <Route path="/css-three-d-transform" element={<CssThreedTransform />} />
 <Route path="/css-transition" element={<CssTransition />} />
 <Route path="/css-animation" element={<CssAnimation />} />
 <Route path="/css-tooltip" element={<CssTooltip />} />
 <Route path="/css-object-fit" element={<CssObjectFit />} />
 <Route path="/css-masking" element={<CssMasking />} />
 <Route path="/css-buttons" element={<CssButtons />} />
 <Route path="/css-flexbox" element={<CssFlexBox />} />
 <Route path="/css-grid" element={<CssGrid />} />
 <Route path="/css-responsive" element={<CssResponsive />} />
 <Route path="/css-media-queries" element={<CssMediaQueries />} />
           
           {/* ✅ JAVASCRIPT section */}
           <Route path="tutorials/javascript" element = {<JavascriptHome />} />
           <Route path="js-intro" element = {<JsIntro />} />
           <Route path="js-history" element = {<JsHistory />} />
           <Route path="js-values-variables" element = {<JsValuesVariables />} />
           <Route path="js-datatypes" element = {<JsDatatypes />} />
           <Route path="js-expressions" element = {<JsExpressions />} />
           <Route path="js-types-of-operators" element = {<JsTypesOfOperators />} />
           <Route path="js-control-loop" element = {<JsControlStatementsLoops />} />
           <Route path="js-function" element = {<JsFunction />} />
           <Route path="js-keywords" element = {<JsKeywords />} />
           <Route path="js-arrow-fn" element = {<JsArrowFn />} />
           <Route path="js-arrays" element = {<JsArrays />} />
           <Route path="js-access-modify" element = {<JsArrAccessModify />} />
           <Route path="js-array-loops" element = {<JsArrayLoops />} />
           <Route path="js-array-search" element = {<JsArrSearch />} />
           <Route path="js-strings" element = {<JsStrings />} />
           <Route path="js-bom" element = {<JsBom />} />
           <Route path="js-string-methods" element = {<JsStringMethod />} />
           <Route path="js-dom" element = {<JsDom />} />
           <Route path="js-math" element = {<JsMathFormula />} />
           <Route path="js-input-call" element = {<JsInputCall />} />
           <Route path="js-events" element = {<JsEvents />} />
           <Route path="js-local-storage" element = {<JsLocalStorage />} />
           <Route path="js-session-storage" element = {<JsSessionStorage />} />
           <Route path="js-json" element = {<JsJson />} />
           <Route path="js-date-time" element = {<JsDateTime />} />
           <Route path="js-time-event" element = {<JsTimeEvent />} />
           <Route path="js-objects" element = {<JsObjects />} />
           <Route path="js-promises" element = {<JsPromises />} />
           <Route path="js-sync-async" element = {<JsSyncAsync />} />
           <Route path="js-hell" element = {<JsCallbackHell />} />
           <Route path="js-api" element = {<JsApiFetching />} />
           <Route path="js-remaining" element = {<JsRemaining />} />
           <Route path="js-working" element = {<JsWorking />} />
{/* SQL SECTION  */}
<Route path="tutorials/sql" element = {<SqlHome />} />
<Route path="sql-intro" element = {<SqlIntro />} />
<Route path="sql-installation" element = {<SqlInstallation />} />
<Route path="sql-database" element = {<SqlDatabases />} />
<Route path="sql-tables" element = {<SqlTables />} />
<Route path="sql-queries" element = {<SqlQueries />} />
<Route path="sql-insert" element = {<SqlInsert />} />
<Route path="sql-select" element = {<SqlSelect />} />
<Route path="sql-update" element = {<SqlUpdate />} />
<Route path="sql-delete" element = {<SqlDelete />} />
<Route path="sql-where" element = {<SqlWhereClause />} />
<Route path="sql-order-by" element = {<SqlOrderBy />} />
<Route path="sql-group-by" element = {<SqlGroupBy />} />
<Route path="sql-joins" element = {<SqlJoins />} />
<Route path="sql-subqueries" element = {<SqlSubQueries />} />
<Route path="sql-views" element = {<SqlViews />} />
<Route path="sql-index" element = {<SqlIndexes />} />
<Route path="sql-constraints" element = {<SqlConstraints />} />
<Route path="sql-functions" element = {<SqlFunctions />} />
<Route path="sql-triggers" element = {<SqlTriggers />} />





{/* Other main routes */}
        <Route path="/exercises" element={<Exercises />} />
        <Route path="/services" element={<Services />} />
        <Route path="/teachers" element={<Teachers />} />
         <Route path="/roadmap/:subject" element={<Roadmap />} />
        <Route path="/upgrade" element={<Upgrade />} />
        <Route path="/certified" element={<Certified />} />
        <Route path="/theme" element={<Theme />} />
      </Routes>
    </Router>
  );
}

export default App;
