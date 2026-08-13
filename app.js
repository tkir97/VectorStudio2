const SVG_NS = "http://www.w3.org/2000/svg";
const DEFAULT_SHAPE_STROKE = "#8b5cf6";

const svg = document.querySelector("#canvas");
const art = document.querySelector("#art");
const fillSeamUnderlay = document.querySelector("#fillSeamUnderlay");
const artboardSurface = document.querySelector("#artboardSurface");
const selectionOverlay = document.querySelector("#selectionOverlay");
const perspectiveOverlay = document.querySelector("#perspectiveOverlay");
const perspective2Toggle = document.querySelector("#perspective2Toggle");
const perspectivePlaneSelector = document.querySelector("#perspectivePlaneSelector");
const selectionQuickMenu = document.querySelector("#selectionQuickMenu");
const canvasContextMenu = document.querySelector("#canvasContextMenu");
const canvasTabContextMenu = document.querySelector("#canvasTabContextMenu");
const tools = [...document.querySelectorAll(".tool[data-tool]")];

const fill = document.querySelector("#fill");
const stroke = document.querySelector("#stroke");
const strokeWidth = document.querySelector("#strokeWidth");
const fillOpacity = document.querySelector("#fillOpacity");
const fillOpacityNumber = document.querySelector("#fillOpacityNumber");
const strokeOpacity = document.querySelector("#strokeOpacity");
const strokeOpacityNumber = document.querySelector("#strokeOpacityNumber");
const strokeWidthNumber = document.querySelector("#strokeWidthNumber");
const topFill = document.querySelector("#topFill");
const topStroke = document.querySelector("#topStroke");
const topStrokeWidth = document.querySelector("#topStrokeWidth");
const strokeValue = document.querySelector("#strokeValue");
const fillOpacityValue = document.querySelector("#fillOpacityValue");
const strokeOpacityValue = document.querySelector("#strokeOpacityValue");
const strokeCap = document.querySelector("#strokeCap");
const strokeJoin = document.querySelector("#strokeJoin");
const strokeMiterLimit = document.querySelector("#strokeMiterLimit");
const strokeProfile = document.querySelector("#strokeProfile");
const strokeDash = document.querySelector("#strokeDash");
const strokeDashOffset = document.querySelector("#strokeDashOffset");
const strokeDashOffsetValue = document.querySelector("#strokeDashOffsetValue");
const fillType = document.querySelector("#fillType");
const gradientEditor = document.querySelector("#gradientEditor");
const gradientPreview = document.querySelector("#gradientPreview");
const gradientStart = document.querySelector("#gradientStart");
const gradientEnd = document.querySelector("#gradientEnd");
const gradientStartOffset = document.querySelector("#gradientStartOffset");
const gradientEndOffset = document.querySelector("#gradientEndOffset");
const gradientStartOffsetValue = document.querySelector("#gradientStartOffsetValue");
const gradientEndOffsetValue = document.querySelector("#gradientEndOffsetValue");
const gradientAngle = document.querySelector("#gradientAngle");
const gradientAngleValue = document.querySelector("#gradientAngleValue");
const gradientCenterX = document.querySelector("#gradientCenterX");
const gradientCenterY = document.querySelector("#gradientCenterY");
const gradientRadius = document.querySelector("#gradientRadius");
const gradientCenterXValue = document.querySelector("#gradientCenterXValue");
const gradientCenterYValue = document.querySelector("#gradientCenterYValue");
const gradientRadiusValue = document.querySelector("#gradientRadiusValue");
const linearGradientControls = document.querySelector("#linearGradientControls");
const radialGradientControls = document.querySelector("#radialGradientControls");
const patternEditor = document.querySelector("#patternEditor");
const patternSwatch = document.querySelector("#patternSwatch");
const patternPreview = document.querySelector("#patternPreview");
const createPatternFromSelectionButton = document.querySelector("#createPatternFromSelection");
const patternScale = document.querySelector("#patternScale");
const patternRotation = document.querySelector("#patternRotation");
const patternSpacingX = document.querySelector("#patternSpacingX");
const patternSpacingY = document.querySelector("#patternSpacingY");
const patternScaleValue = document.querySelector("#patternScaleValue");
const patternRotationValue = document.querySelector("#patternRotationValue");
const patternSpacingXValue = document.querySelector("#patternSpacingXValue");
const patternSpacingYValue = document.querySelector("#patternSpacingYValue");
const paintDefs = document.querySelector("#paintDefs");

const canvasWidthInput = document.querySelector("#canvasWidth");
const canvasHeightInput = document.querySelector("#canvasHeight");
const preset = document.querySelector("#preset");
const canvasStatus = document.querySelector("#canvasStatus");
const canvasTabs = document.querySelector("#canvasTabs");
const newCanvasTabButton = document.querySelector("#newCanvasTab");
const newDocumentModal = document.querySelector("#newDocumentModal");
const newDocumentName = document.querySelector("#newDocumentName");
const newDocumentPreset = document.querySelector("#newDocumentPreset");
const newDocumentWidth = document.querySelector("#newDocumentWidth");
const newDocumentHeight = document.querySelector("#newDocumentHeight");
const newDocumentBackground = document.querySelector("#newDocumentBackground");
const newDocumentTransparent = document.querySelector("#newDocumentTransparent");
const newDocumentThemeChoices = document.querySelector("#newDocumentThemeChoices");
const polygonSidesModal = document.querySelector("#polygonSidesModal");
const helpGuideModal = document.querySelector("#helpGuideModal");
const helpGuideSearch = document.querySelector("#helpGuideSearch");
const clearHelpGuideSearch = document.querySelector("#clearHelpGuideSearch");
const helpGuideNav = document.querySelector("#helpGuideNav");
const helpGuideContent = document.querySelector("#helpGuideContent");
const helpSearchSummary = document.querySelector("#helpSearchSummary");
const helpNoResults = document.querySelector("#helpNoResults");
const closeHelpGuideButton = document.querySelector("#closeHelpGuide");
const polygonSidesInput = document.querySelector("#polygonSidesInput");
const polygonSidesPreviewShape = document.querySelector("#polygonSidesPreviewShape");
const polygonSidesDecrease = document.querySelector("#polygonSidesDecrease");
const polygonSidesIncrease = document.querySelector("#polygonSidesIncrease");
const closePolygonSidesModalButton = document.querySelector("#closePolygonSidesModal");
const cancelPolygonSidesButton = document.querySelector("#cancelPolygonSides");
const confirmPolygonSidesButton = document.querySelector("#confirmPolygonSides");
const swapNewDocumentSize = document.querySelector("#swapNewDocumentSize");
const closeNewDocumentModalButton = document.querySelector("#closeNewDocumentModal");
const cancelNewDocumentButton = document.querySelector("#cancelNewDocument");
const createNewDocumentButton = document.querySelector("#createNewDocument");
const toolStatus = document.querySelector("#toolStatus");
const artboardWrap = document.querySelector("#artboardWrap");
const canvasBackground = document.querySelector("#canvasBackground");
const canvasTransparent = document.querySelector("#canvasTransparent");
const projectFileInput = document.querySelector("#projectFileInput");
const imageFileInput = document.querySelector("#imageFileInput");
const advancedTransformToggle = document.querySelector("#advancedTransformToggle");
const advancedTransformPanel = document.querySelector("#advancedTransformPanel");
const closeAdvancedTransformButton = document.querySelector("#closeAdvancedTransform");
const radialRepeatPanel = document.querySelector("#radialRepeatPanel");
const repeatGridPanel = document.querySelector("#repeatGridPanel");
const geometryConstraintsPanel = document.querySelector("#geometryConstraintsPanel");
const geometryConstraintDistanceInput = document.querySelector("#geometryConstraintDistance");
const geometryConstraintAngleInput = document.querySelector("#geometryConstraintAngle");
const setDistanceConstraintButton = document.querySelector("#setDistanceConstraint");
const setAngleConstraintButton = document.querySelector("#setAngleConstraint");
const clearGeometryConstraintsButton = document.querySelector("#clearGeometryConstraints");
const geometryConstraintList = document.querySelector("#geometryConstraintList");
const closeGeometryConstraintsButton = document.querySelector("#closeGeometryConstraints");
const captureCrossConstraintAButton = document.querySelector("#captureCrossConstraintA");
const captureCrossConstraintBButton = document.querySelector("#captureCrossConstraintB");
const crossConstraintAReadout = document.querySelector("#crossConstraintAReadout");
const crossConstraintBReadout = document.querySelector("#crossConstraintBReadout");
const crossConstraintDistanceInput = document.querySelector("#crossConstraintDistance");
const setCrossPathDistanceConstraintButton = document.querySelector("#setCrossPathDistanceConstraint");
const clearCrossConstraintEndpointsButton = document.querySelector("#clearCrossConstraintEndpoints");
const startConstraintMakerButton = document.querySelector("#startConstraintMaker");
const constraintMakerStatus = document.querySelector("#constraintMakerStatus");
const constraintMakerTypeButtons = [...document.querySelectorAll("[data-constraint-maker-type]")];
const constraintValuePopup = document.querySelector("#constraintValuePopup");
const constraintValuePopupInput = document.querySelector("#constraintValuePopupInput");
const artBrushPanel = document.querySelector("#artBrushPanel");
const createArtBrushPresetButton = document.querySelector("#createArtBrushPreset");
const artBrushPresetSelect = document.querySelector("#artBrushPresetSelect");
const artBrushSpacing = document.querySelector("#artBrushSpacing");
const artBrushScale = document.querySelector("#artBrushScale");
const artBrushOffset = document.querySelector("#artBrushOffset");
const artBrushRotation = document.querySelector("#artBrushRotation");
const applyArtBrushButton = document.querySelector("#applyArtBrush");
const expandArtBrushButton = document.querySelector("#expandArtBrush");
const closeArtBrushButton = document.querySelector("#closeArtBrush");
const threeDPanel = document.querySelector("#threeDPanel");
const threeDDepth = document.querySelector("#threeDDepth");
const threeDRotateX = document.querySelector("#threeDRotateX");
const threeDRotateY = document.querySelector("#threeDRotateY");
const threeDRotateZ = document.querySelector("#threeDRotateZ");
const threeDMoveX = document.querySelector("#threeDMoveX");
const threeDMoveY = document.querySelector("#threeDMoveY");
const threeDMoveZ = document.querySelector("#threeDMoveZ");
const doneThreeDPanelButton = document.querySelector("#doneThreeDPanel");
const expandThreeDPanelButton = document.querySelector("#expandThreeDPanel");
const closeThreeDPanelButton = document.querySelector("#closeThreeDPanel");
const pathRepeatPanel = document.querySelector("#pathRepeatPanel");
const pathRepeatCount = document.querySelector("#pathRepeatCount");
const pathRepeatStart = document.querySelector("#pathRepeatStart");
const pathRepeatEnd = document.querySelector("#pathRepeatEnd");
const pathRepeatOrientation = document.querySelector("#pathRepeatOrientation");
const pathRepeatRotation = document.querySelector("#pathRepeatRotation");
const pathRepeatScale = document.querySelector("#pathRepeatScale");
const editPathRepeatGuideButton = document.querySelector("#editPathRepeatGuide");
const editPathRepeatShapeButton = document.querySelector("#editPathRepeatShape");
const donePathRepeatPanelButton = document.querySelector("#donePathRepeatPanel");
const expandPathRepeatPanelButton = document.querySelector("#expandPathRepeatPanel");
const closePathRepeatPanelButton = document.querySelector("#closePathRepeatPanel");
const doneRadialRepeatPanelButton = document.querySelector("#doneRadialRepeatPanel");
const expandRadialRepeatPanelButton = document.querySelector("#expandRadialRepeatPanel");
const closeRadialRepeatPanelButton = document.querySelector("#closeRadialRepeatPanel");
const expandRepeatGridPanelButton = document.querySelector("#expandRepeatGridPanel");
const closeRepeatGridPanelButton = document.querySelector("#closeRepeatGridPanel");
const radialRepeatCount = document.querySelector("#radialRepeatCount");
const radialRepeatRadius = document.querySelector("#radialRepeatRadius");
const radialRepeatStartAngle = document.querySelector("#radialRepeatStartAngle");
const radialRepeatSweepAngle = document.querySelector("#radialRepeatSweepAngle");
const radialRepeatOrientation = document.querySelector("#radialRepeatOrientation");
const radialRepeatRotation = document.querySelector("#radialRepeatRotation");
const radialRepeatScale = document.querySelector("#radialRepeatScale");
const repeatGridColumns = document.querySelector("#repeatGridColumns");
const repeatGridRows = document.querySelector("#repeatGridRows");
const repeatGridSpacingX = document.querySelector("#repeatGridSpacingX");
const repeatGridSpacingY = document.querySelector("#repeatGridSpacingY");
const repeatGridRotation = document.querySelector("#repeatGridRotation");
const repeatGridScale = document.querySelector("#repeatGridScale");
const saveProjectModal = document.querySelector("#saveProjectModal");
const saveProjectFilename = document.querySelector("#saveProjectFilename");
const confirmSaveProject = document.querySelector("#confirmSaveProject");
const cancelSaveProject = document.querySelector("#cancelSaveProject");
const closeSaveProjectModal = document.querySelector("#closeSaveProjectModal");
const historySteps = document.querySelector("#historySteps");
const historyUndoButton = document.querySelector("#historyUndoButton");
const historyRedoButton = document.querySelector("#historyRedoButton");
const historyPositionLabel = document.querySelector("#historyPositionLabel");
const historyView = document.querySelector("#historyView");
const offsetPathModal = document.querySelector("#offsetPathModal");
const offsetPathAmount = document.querySelector("#offsetPathAmount");
const offsetPathJoin = document.querySelector("#offsetPathJoin");
const offsetPathMessage = document.querySelector("#offsetPathMessage");
const closeOffsetPathModalButton = document.querySelector("#closeOffsetPathModal");
const cancelOffsetPathButton = document.querySelector("#cancelOffsetPath");
const confirmOffsetPathButton = document.querySelector("#confirmOffsetPath");
const offsetPathDecreaseButton = document.querySelector("#offsetPathDecrease");
const offsetPathIncreaseButton = document.querySelector("#offsetPathIncrease");
const offsetPathDirection = document.querySelector("#offsetPathDirection");
const freeDrawSmoothing = document.querySelector("#freeDrawSmoothing");
const freeDrawSmoothingValue = document.querySelector("#freeDrawSmoothingValue");
const freeDrawShapeDetection = document.querySelector("#freeDrawShapeDetection");
const layersPanel = document.querySelector("#layers");
const objectCount = document.querySelector("#objectCount");
const transformSection = document.querySelector("#transformSection");
const transformEmptyState = document.querySelector("#transformEmptyState");
const transformControls = document.querySelector("#transformControls");
const transformX = document.querySelector("#transformX");
const transformY = document.querySelector("#transformY");
const transformWidth = document.querySelector("#transformWidth");
const transformHeight = document.querySelector("#transformHeight");
const transformRotation = document.querySelector("#transformRotation");
const transformScaleX = document.querySelector("#transformScaleX");
const transformScaleY = document.querySelector("#transformScaleY");
const pathfinderHint = document.querySelector("#pathfinderHint");
const pathEditingHint = document.querySelector("#pathEditingHint");
const transformLockAspect = document.querySelector("#transformLockAspect");
const textEditorOverlay = document.querySelector("#textEditorOverlay");
const textPropertiesEmpty = document.querySelector("#textPropertiesEmpty");
const textPropertiesControls = document.querySelector("#textPropertiesControls");
const textFontFamily = document.querySelector("#textFontFamily");
const textFontWeight = document.querySelector("#textFontWeight");
const textFontSize = document.querySelector("#textFontSize");
const textLineHeight = document.querySelector("#textLineHeight");
const textLetterSpacing = document.querySelector("#textLetterSpacing");
const textAlign = document.querySelector("#textAlign");
const editTextContentButton = document.querySelector("#editTextContent");
const convertTextToOutlinesButton = document.querySelector("#convertTextToOutlines");
const textOutlineHint = document.querySelector("#textOutlineHint");
const googleFontInput = document.querySelector("#googleFontInput");
const addGoogleFontButton = document.querySelector("#addGoogleFont");
const googleFontMessage = document.querySelector("#googleFontMessage");

let activeTool = "select";

let perspective2State = {
  horizonY: 220,
  leftVP: { x: -260, y: 220 },
  rightVP: { x: 1220, y: 220 },
  visible: false,
  activeSide: "right"
};

let perspective2Drag = null;
let perspective2Draw = null;
let selected = null;
let selectedItems = [];
let marquee = null;
let marqueeStart = null;
let pendingShape = null;
let startPoint = null;
let pendingNgonCenter = null;
let currentNgonSides = 5;
let dragging = false;
let dragOffset = null;
let editDrag = null;
let selectedAnchorIndex = null;
let selectedAnchorIndices = new Set();
let selectedVertexRefs = [];
let vertexMarquee = null;
let zoom = 1;
let zoomPanX = 0;
let zoomPanY = 0;
let selectionPanDrag = null;
let objectCounter = 0;
let canvasWidth = 960;
let canvasHeight = 640;
let canvasBackgroundColor = "#ffffff";

const PASTEBOARD_SCALE = 5;
const PASTEBOARD_MARGIN_UNITS = 2;

function updatePasteboardViewport(width, height) {
  const viewX =
    -width * PASTEBOARD_MARGIN_UNITS;
  const viewY =
    -height * PASTEBOARD_MARGIN_UNITS;
  const viewWidth =
    width * PASTEBOARD_SCALE;
  const viewHeight =
    height * PASTEBOARD_SCALE;

  svg.setAttribute(
    "viewBox",
    `${viewX} ${viewY} ${viewWidth} ${viewHeight}`
  );
  svg.setAttribute("width", viewWidth);
  svg.setAttribute("height", viewHeight);

  if (artboardSurface) {
    artboardSurface.setAttribute("x", 0);
    artboardSurface.setAttribute("y", 0);
    artboardSurface.setAttribute(
      "width",
      width
    );
    artboardSurface.setAttribute(
      "height",
      height
    );
  }
}
let canvasIsTransparent = false;
let applicationTheme = "dark";
let currentProjectName = "untitled.vgs";
let canvasDocuments = [];
let closedCanvasDocuments = [];
let activeCanvasDocumentId = null;
let canvasDocumentCounter = 0;
let switchingCanvasDocument = false;

/* Local autosave */
const AUTOSAVE_STORAGE_KEY =
  "vectorStudio.autosaveSession.v1";
const AUTOSAVE_HISTORY_LIMIT = 30;
let autosaveTimer = null;
let autosaveRestoring = false;

/* Internal vector clipboard */
let vectorClipboard = [];
let vectorClipboardPasteCount = 0;

/* Raster image import/crop */
let imageCropTarget = null;
let imageCropDraft = null;
let imageCropOriginal = null;
let imageCropDrag = null;
let radialRepeatPanelDrag = null;
let radialRepeatPanelManualPosition = null;
let radialRepeatCenterPick = null;
let radialRepeatCenterDrag = null;
let radialRepeatPanelRequested = false;
let repeatGridPanelDrag = null;
let repeatGridPanelManualPosition = null;
let pathRepeatPanelDrag = null;
let pathRepeatPanelManualPosition = null;
let pathRepeatPanelRequested = false;
let geometryConstraintsPanelRequested = false;
let geometryConstraintsPanelDrag = null;
let geometryConstraintsPanelManualPosition = null;
let geometryConstraintCounter = 0;
let documentGeometryConstraints = [];
let crossConstraintEndpointA = null;
let crossConstraintEndpointB = null;
let pathConstraintIdCounter = 0;
let constraintMakerActive = false;
let constraintToolPersistentActive = false;
let constraintMakerType = "auto";
let constraintMakerStage = "a";
let constraintMakerHover = null;
let constraintMakerPendingPlacement = null;
let constraintMakerSelectedEdges = [];
let constraintMakerAnglePlacement = null;
let constraintMakerAngleHoverEdge = null;
let constraintMakerAutoFirstEdge = null;
let constraintMakerSelection = null;
let constraintMakerPlacement = null;
let constraintMakerPlacementMode = null;

let artBrushPanelRequested = false;
let artBrushPresets = [];
let artBrushPresetCounter = 0;
let artBrushPanelDrag = null;
let artBrushPanelManualPosition = null;

let threeDPanelRequested = false;
let threeDPanelDrag = null;
let threeDPanelManualPosition = null;
let threeDOrbitDrag = null;
let threeDSelectedFace = null;
let pathRepeatGuideEdit = false;
let pathRepeatGuideDrag = null;
let pathRepeatShapeEdit = null;
let pathRepeatShapeEditSyncing = false;
let advancedTransformPanelDrag = null;
let advancedTransformPanelManualPosition = null;

/* Selection quick-menu dragging */
let selectionQuickMenuDrag = null;
let selectionQuickMenuManualPosition = null;

/* Free Draw / Pencil state */
let freeDrawPointerId = null;
let freeDrawPoints = [];
let freeDrawPreview = null;
const FREE_DRAW_SMOOTHING_KEY =
  "vectorStudio.freeDrawSmoothing";
const FREE_DRAW_SHAPE_DETECTION_KEY =
  "vectorStudio.freeDrawShapeDetection";

/* Pen state */
let activePath = null;
let pathAnchors = [];
let penPointerDown = false;
let penDownPoint = null;
let penPendingAnchor = null;
let penContinuationCandidate = null;

/* Shape Builder state */
let shapeBuilderDrawing = false;
let shapeBuilderPoints = [];
let shapeBuilderHits = [];
let shapeBuilderRegions = [];
let shapeBuilderSources = [];
let shapeBuilderSubtracting = false;
let shapeBuilderHoverRegion = null;
let shapeBuilderAltHeld = false;
let paperReady = false;
let shapeBuilderTopologyEngine = "jsts";
let shapeBuilderTopologyReady = false;
let shapeBuilderTopologyFaceCount = 0;
let shapeBuilderTopologyPolygonizedFaceCount = 0;
let shapeBuilderTopologyBoundaryCount = 0;
let shapeBuilderTopologyTouchSnapCount = 0;
let shapeBuilderTopologyError = null;
let shapeBuilderTopologyCacheKey = "";
let shapeBuilderTopologyCacheRegions = null;
let shapeBuilderTopologyCacheSources = [];
let shapeBuilderTopologyBuildMs = 0;
let shapeBuilderTopologyTouchChecks = 0;


window.getShapeBuilderTopologyDiagnostics =
  function getShapeBuilderTopologyDiagnostics() {
    return {
      engine:
        shapeBuilderTopologyEngine,
      ready:
        shapeBuilderTopologyReady,
      boundaries:
        shapeBuilderTopologyBoundaryCount,
      faces:
        shapeBuilderTopologyFaceCount,
      liveRegions:
        Array.isArray(
          shapeBuilderRegions
        )
          ? shapeBuilderRegions.length
          : 0,
      polygonizedFaces:
        shapeBuilderTopologyPolygonizedFaceCount,
      snappedTouches:
        shapeBuilderTopologyTouchSnapCount,
      error:
        shapeBuilderTopologyError
          ? String(
              shapeBuilderTopologyError
            )
          : null,
      libraryLoaded:
        typeof window.jsts !==
          "undefined",
      hoverRegion:
        shapeBuilderHoverRegion?.id ||
        null,
      activeHitCount:
        shapeBuilderHits.length,
      buildMs:
        shapeBuilderTopologyBuildMs,
      touchProjectionChecks:
        shapeBuilderTopologyTouchChecks,
      cacheKey:
        shapeBuilderTopologyCacheKey
          ? "active"
          : "empty"
    };
  };

function updateShapeBuilderTopologyStatus() {
  if (activeTool !== "shapeBuilder") {
    return;
  }

  if (
    typeof window.jsts === "undefined"
  ) {
    toolStatus.textContent =
      "Shape Builder Tool • JSTS unavailable";
    return;
  }

  /*
   * The user-facing region count must describe the regions that can actually
   * be hovered / hit / merged, not an intermediate polygonizer diagnostic.
   */
  const liveRegionCount =
    Array.isArray(
      shapeBuilderRegions
    )
      ? shapeBuilderRegions.length
      : 0;

  const suffix =
    liveRegionCount > 0
      ? ` • ${liveRegionCount} regions`
      : "";

  toolStatus.textContent =
    `Shape Builder Tool • JSTS topology${suffix}`;
}

let shiftDown = false;
let textCreateDrag = null;
let activeTextEdit = null;
const loadedOutlineFonts = new Map();
const customGoogleFonts = new Map();
const googleFontStylesheets = new Map();
const googleFontOutlineSources = new Map();
const googleFontOutlineSupport = new Map();

/* Undo / redo history */
const HISTORY_LIMIT = 100;
let undoHistory = [];
let redoHistory = [];
let undoHistoryMeta = [];
let redoHistoryMeta = [];
let historyRestoring = false;

/*
 * Illustrator-style Repeat Action remembers the most recent repeatable
 * transform delta. Copy mode duplicates the current selection in-place
 * before applying the delta.
 */
let lastRepeatAction = null;
let repeatActionApplying = false;

let transformAspectLocked = true;
let transformPanelUpdating = false;

/* Snapping */
const SNAP_THRESHOLD_PX = 8;
const GRID_SIZE = 10;
const snapSettings = {
  smartGuides: true,
  grid: true,
  guides: true,
  objectEdges: true,
  objectCenters: true,
  canvasEdges: true,
  canvasCenter: true,
  rotation: true
};
let currentSnapGuides = { x: null, y: null };
let currentSmartGuideData = {
  lines: [],
  labels: [],
  intersections: []
};
let documentGuides = [];
let guidesVisible = true;
let guidesLocked = false;
let guideDrag = null;
let roundedCornerSelection = new Set();
const expandedLayerGroups = new Set();





function resetSmartGuideData() {
  currentSmartGuideData = {
    lines: [],
    labels: [],
    intersections: []
  };

  if (
    typeof selectionOverlay !==
      "undefined" &&
    selectionOverlay
  ) {
    clearRenderedSmartGuides();
  }
}

function pushSmartGuideLine(
  x1,
  y1,
  x2,
  y2,
  kind = "alignment"
) {
  if (!snapSettings.smartGuides) {
    return;
  }

  currentSmartGuideData.lines.push({
    x1,
    y1,
    x2,
    y2,
    kind
  });
}

function pushSmartGuideLabel(
  x,
  y,
  text,
  kind = "distance"
) {
  if (!snapSettings.smartGuides) {
    return;
  }

  currentSmartGuideData.labels.push({
    x,
    y,
    text,
    kind
  });
}

function pushSmartGuideIntersection(
  x,
  y
) {
  if (!snapSettings.smartGuides) {
    return;
  }

  currentSmartGuideData.intersections.push({
    x,
    y
  });
}

function formatSmartDistance(
  value
) {
  const rounded =
    Math.round(
      Math.abs(value) * 10
    ) / 10;

  return `${rounded} px`;
}

function stationaryObjectBounds(
  excludeElements = []
) {
  const excluded =
    new Set(excludeElements);

  return [
    ...art.querySelectorAll(
      ":scope > [data-object='true']"
    )
  ]
    .filter(isLayerInteractive)
    .filter(
      element =>
        !excluded.has(element)
    )
    .map(element => ({
      element,
      ...elementCanvasBounds(
        element
      )
    }));
}

function rangesOverlap(
  a1,
  a2,
  b1,
  b2,
  padding = 0
) {
  return !(
    a2 <
      b1 - padding ||
    a1 >
      b2 + padding
  );
}

function smartAngleSnapPoint(
  point,
  origin,
  increments = 45,
  toleranceDegrees = 4
) {
  if (
    !snapSettings.smartGuides ||
    !origin
  ) {
    return {
      point,
      snapped: false,
      angle: null
    };
  }

  const dx =
    point.x - origin.x;

  const dy =
    point.y - origin.y;

  const length =
    Math.hypot(dx, dy);

  if (length < 1e-6) {
    return {
      point,
      snapped: false,
      angle: null
    };
  }

  const rawAngle =
    Math.atan2(dy, dx) *
    180 /
    Math.PI;

  const snappedAngle =
    Math.round(
      rawAngle /
      increments
    ) *
    increments;

  let difference =
    Math.abs(
      rawAngle -
      snappedAngle
    );

  difference =
    Math.min(
      difference,
      360 - difference
    );

  if (
    difference >
    toleranceDegrees
  ) {
    return {
      point,
      snapped: false,
      angle: null
    };
  }

  const radians =
    snappedAngle *
    Math.PI /
    180;

  const snappedPoint = {
    x:
      origin.x +
      Math.cos(radians) *
      length,
    y:
      origin.y +
      Math.sin(radians) *
      length
  };

  pushSmartGuideLine(
    origin.x,
    origin.y,
    snappedPoint.x,
    snappedPoint.y,
    "angle"
  );

  pushSmartGuideLabel(
    (
      origin.x +
      snappedPoint.x
    ) / 2,
    (
      origin.y +
      snappedPoint.y
    ) / 2 -
      10 /
      Math.max(
        zoom,
        0.05
      ),
    `${((snappedAngle % 360) + 360) % 360}°`,
    "angle"
  );

  return {
    point: snappedPoint,
    snapped: true,
    angle: snappedAngle
  };
}


function smartEqualSpacingSnap(
  bounds,
  excluded
) {
  if (
    !snapSettings.smartGuides
  ) {
    return null;
  }

  const threshold =
    snapThreshold();

  const stationary =
    stationaryObjectBounds(
      excluded
    );

  const horizontalCandidates =
    stationary.filter(item =>
      rangesOverlap(
        bounds.top,
        bounds.bottom,
        item.top,
        item.bottom,
        threshold * 3
      )
    );

  const verticalCandidates =
    stationary.filter(item =>
      rangesOverlap(
        bounds.left,
        bounds.right,
        item.left,
        item.right,
        threshold * 3
      )
    );

  const left =
    horizontalCandidates
      .filter(
        item =>
          item.right <=
          bounds.left
      )
      .sort(
        (a, b) =>
          b.right - a.right
      )[0] || null;

  const right =
    horizontalCandidates
      .filter(
        item =>
          item.left >=
          bounds.right
      )
      .sort(
        (a, b) =>
          a.left - b.left
      )[0] || null;

  const top =
    verticalCandidates
      .filter(
        item =>
          item.bottom <=
          bounds.top
      )
      .sort(
        (a, b) =>
          b.bottom - a.bottom
      )[0] || null;

  const bottom =
    verticalCandidates
      .filter(
        item =>
          item.top >=
          bounds.bottom
      )
      .sort(
        (a, b) =>
          a.top - b.top
      )[0] || null;

  const leftGap =
    left
      ? bounds.left -
        left.right
      : null;

  const rightGap =
    right
      ? right.left -
        bounds.right
      : null;

  const topGap =
    top
      ? bounds.top -
        top.bottom
      : null;

  const bottomGap =
    bottom
      ? bottom.top -
        bounds.bottom
      : null;

  let horizontal = null;

  if (
    left &&
    right &&
    leftGap >= 0 &&
    rightGap >= 0
  ) {
    const difference =
      rightGap -
      leftGap;

    horizontal = {
      left,
      right,
      leftGap,
      rightGap,
      equal:
        Math.abs(
          difference
        ) <= threshold * 1.5,
      adjustment:
        Math.abs(
          difference
        ) <= threshold * 2.25
          ? difference / 2
          : 0,
      gap:
        (
          leftGap +
          rightGap
        ) / 2
    };
  } else if (
    left ||
    right
  ) {
    horizontal = {
      left,
      right,
      leftGap,
      rightGap,
      equal: false,
      adjustment: 0,
      gap:
        leftGap ??
        rightGap
    };
  }

  let vertical = null;

  if (
    top &&
    bottom &&
    topGap >= 0 &&
    bottomGap >= 0
  ) {
    const difference =
      bottomGap -
      topGap;

    vertical = {
      top,
      bottom,
      topGap,
      bottomGap,
      equal:
        Math.abs(
          difference
        ) <= threshold * 1.5,
      adjustment:
        Math.abs(
          difference
        ) <= threshold * 2.25
          ? difference / 2
          : 0,
      gap:
        (
          topGap +
          bottomGap
        ) / 2
    };
  } else if (
    top ||
    bottom
  ) {
    vertical = {
      top,
      bottom,
      topGap,
      bottomGap,
      equal: false,
      adjustment: 0,
      gap:
        topGap ??
        bottomGap
    };
  }

  return {
    horizontal,
    vertical
  };
}



function addSmartGapMarker(
  x1,
  y1,
  x2,
  y2,
  label,
  equal = false
) {
  pushSmartGuideLine(
    x1,
    y1,
    x2,
    y2,
    equal
      ? "spacing-equal"
      : "spacing"
  );

  const tick =
    4 /
    Math.max(
      zoom,
      0.05
    );

  if (
    Math.abs(
      y2 - y1
    ) <
    Math.abs(
      x2 - x1
    )
  ) {
    pushSmartGuideLine(
      x1,
      y1 - tick,
      x1,
      y1 + tick,
      equal
        ? "spacing-equal"
        : "spacing"
    );

    pushSmartGuideLine(
      x2,
      y2 - tick,
      x2,
      y2 + tick,
      equal
        ? "spacing-equal"
        : "spacing"
    );
  } else {
    pushSmartGuideLine(
      x1 - tick,
      y1,
      x1 + tick,
      y1,
      equal
        ? "spacing-equal"
        : "spacing"
    );

    pushSmartGuideLine(
      x2 - tick,
      y2,
      x2 + tick,
      y2,
      equal
        ? "spacing-equal"
        : "spacing"
    );
  }

  pushSmartGuideLabel(
    (
      x1 +
      x2
    ) / 2,
    (
      y1 +
      y2
    ) / 2 -
      7 /
      Math.max(
        zoom,
        0.05
      ),
    label,
    equal
      ? "spacing-equal"
      : "spacing"
  );
}

function addEqualSpacingVisuals(
  bounds,
  spacing
) {
  if (
    !snapSettings.smartGuides ||
    !spacing
  ) {
    return;
  }

  if (spacing.horizontal) {
    const h =
      spacing.horizontal;

    const y =
      Math.min(
        bounds.top,
        h.left?.top ??
          bounds.top,
        h.right?.top ??
          bounds.top
      ) -
      18 /
      Math.max(
        zoom,
        0.05
      );

    if (
      h.left &&
      h.leftGap !== null &&
      h.leftGap >= 0
    ) {
      addSmartGapMarker(
        h.left.right,
        y,
        bounds.left,
        y,
        formatSmartDistance(
          h.leftGap
        ),
        h.equal
      );
    }

    if (
      h.right &&
      h.rightGap !== null &&
      h.rightGap >= 0
    ) {
      addSmartGapMarker(
        bounds.right,
        y,
        h.right.left,
        y,
        formatSmartDistance(
          h.rightGap
        ),
        h.equal
      );
    }

    if (
      h.equal &&
      h.left &&
      h.right
    ) {
      pushSmartGuideLabel(
        (
          bounds.left +
          bounds.right
        ) / 2,
        y -
          18 /
          Math.max(
            zoom,
            0.05
          ),
        `Equal spacing • ${formatSmartDistance(h.gap)}`,
        "spacing-equal"
      );
    }
  }

  if (spacing.vertical) {
    const v =
      spacing.vertical;

    const x =
      Math.max(
        bounds.right,
        v.top?.right ??
          bounds.right,
        v.bottom?.right ??
          bounds.right
      ) +
      18 /
      Math.max(
        zoom,
        0.05
      );

    if (
      v.top &&
      v.topGap !== null &&
      v.topGap >= 0
    ) {
      addSmartGapMarker(
        x,
        v.top.bottom,
        x,
        bounds.top,
        formatSmartDistance(
          v.topGap
        ),
        v.equal
      );
    }

    if (
      v.bottom &&
      v.bottomGap !== null &&
      v.bottomGap >= 0
    ) {
      addSmartGapMarker(
        x,
        bounds.bottom,
        x,
        v.bottom.top,
        formatSmartDistance(
          v.bottomGap
        ),
        v.equal
      );
    }

    if (
      v.equal &&
      v.top &&
      v.bottom
    ) {
      pushSmartGuideLabel(
        x +
          18 /
          Math.max(
            zoom,
            0.05
          ),
        (
          bounds.top +
          bounds.bottom
        ) / 2,
        `Equal spacing • ${formatSmartDistance(v.gap)}`,
        "spacing-equal"
      );
    }
  }
}


function addMoveDistanceReadout(
  bounds,
  dx,
  dy
) {
  if (
    !snapSettings.smartGuides
  ) {
    return;
  }

  const x =
    bounds.right +
    12 /
    Math.max(
      zoom,
      0.05
    );

  const y =
    bounds.bottom +
    16 /
    Math.max(
      zoom,
      0.05
    );

  pushSmartGuideLabel(
    x,
    y,
    `Δx ${formatSmartDistance(dx)}  Δy ${formatSmartDistance(dy)}`,
    "distance"
  );
}


function snapThreshold() {
  return SNAP_THRESHOLD_PX / Math.max(zoom, 0.05);
}

function snapCandidateValues(excludeElements = []) {
  const excluded = new Set(excludeElements);
  const xs = [];
  const ys = [];

  if (snapSettings.canvasEdges) {
    xs.push(0, canvasWidth);
    ys.push(0, canvasHeight);
  }

  if (snapSettings.canvasCenter) {
    xs.push(canvasWidth / 2);
    ys.push(canvasHeight / 2);
  }

  if (snapSettings.guides) {
    documentGuides.forEach(guide => {
      if (guide.orientation === "vertical") {
        xs.push(Number(guide.position));
      } else if (guide.orientation === "horizontal") {
        ys.push(Number(guide.position));
      }
    });
  }

  [...art.querySelectorAll(":scope > [data-object='true']")]
    .filter(isLayerInteractive)
    .filter(element => !excluded.has(element))
    .forEach(element => {
      const b = elementCanvasBounds(element);

      if (snapSettings.objectEdges) {
        xs.push(b.left, b.right);
        ys.push(b.top, b.bottom);
      }

      if (snapSettings.objectCenters) {
        xs.push((b.left + b.right) / 2);
        ys.push((b.top + b.bottom) / 2);
      }
    });

  return { xs, ys };
}

function nearestSnap(value, candidates, threshold) {
  let best = null;
  let bestDistance = threshold + 1;

  candidates.forEach(candidate => {
    const distance = Math.abs(value - candidate);
    if (distance <= threshold && distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  });

  return best;
}

function snapPoint(point, excludeElements = []) {
  resetSmartGuideData();

  const threshold = snapThreshold();
  const { xs, ys } = snapCandidateValues(excludeElements);

  if (snapSettings.grid) {
    xs.push(Math.round(point.x / GRID_SIZE) * GRID_SIZE);
    ys.push(Math.round(point.y / GRID_SIZE) * GRID_SIZE);
  }

  const snappedX = nearestSnap(point.x, xs, threshold);
  const snappedY = nearestSnap(point.y, ys, threshold);

  currentSnapGuides = {
    x: snappedX,
    y: snappedY
  };

  if (
    snapSettings.smartGuides &&
    snappedX !== null
  ) {
    pushSmartGuideLine(
      snappedX,
      0,
      snappedX,
      canvasHeight,
      "alignment"
    );
  }

  if (
    snapSettings.smartGuides &&
    snappedY !== null
  ) {
    pushSmartGuideLine(
      0,
      snappedY,
      canvasWidth,
      snappedY,
      "alignment"
    );
  }

  if (
    snappedX !== null &&
    snappedY !== null
  ) {
    pushSmartGuideIntersection(
      snappedX,
      snappedY
    );
  }

  return {
    x: snappedX ?? point.x,
    y: snappedY ?? point.y
  };
}

function snapShapeCreationPoint(
  point,
  constrain = false,
  fromCenter = false
) {
  resetSmartGuideData();

  if (!pendingShape || !startPoint) {
    return snapPoint(
      point,
      pendingShape ? [pendingShape] : []
    );
  }

  /*
   * Lines snap by their live endpoint either way. In center mode the opposite
   * endpoint is simply mirrored around the start point during drawing.
   */
  if (pendingShape.tagName === "line") {
    resetSmartGuideData();

    const angleResult =
      smartAngleSnapPoint(
        point,
        startPoint,
        45,
        4
      );

    const snapped =
      snapPoint(
        angleResult.point,
        [pendingShape]
      );

    if (
      angleResult.snapped
    ) {
      const savedLines =
        currentSmartGuideData.lines;
      const savedLabels =
        currentSmartGuideData.labels;

      pushSmartGuideLine(
        startPoint.x,
        startPoint.y,
        snapped.x,
        snapped.y,
        "angle"
      );

      if (
        !savedLabels.some(
          label =>
            label.kind ===
            "angle"
        )
      ) {
        pushSmartGuideLabel(
          (
            startPoint.x +
            snapped.x
          ) / 2,
          (
            startPoint.y +
            snapped.y
          ) / 2 -
            10 /
            Math.max(
              zoom,
              0.05
            ),
          `${((angleResult.angle % 360) + 360) % 360}°`,
          "angle"
        );
      }
    }

    return snapped;
  }

  const threshold = snapThreshold();
  const { xs, ys } = snapCandidateValues([pendingShape]);

  let rawDx = point.x - startPoint.x;
  let rawDy = point.y - startPoint.y;

  const signX = Math.sign(rawDx || 1);
  const signY = Math.sign(rawDy || 1);

  function bestCornerAxisSnap(start, end, candidates, axis) {
    const center = (start + end) / 2;
    const pool = [...candidates];

    if (snapSettings.grid) {
      pool.push(
        Math.round(end / GRID_SIZE) * GRID_SIZE,
        Math.round(center / GRID_SIZE) * GRID_SIZE
      );
    }

    let best = null;

    pool.forEach(candidate => {
      const edgeDistance = Math.abs(candidate - end);

      if (
        edgeDistance <= threshold &&
        (!best || edgeDistance < best.distance)
      ) {
        best = {
          end: candidate,
          guide: candidate,
          distance: edgeDistance,
          axis
        };
      }

      const centerDistance = Math.abs(candidate - center);

      if (
        centerDistance <= threshold &&
        (!best || centerDistance < best.distance)
      ) {
        best = {
          end: start + 2 * (candidate - start),
          guide: candidate,
          distance: centerDistance,
          axis
        };
      }
    });

    return best;
  }

  function bestCenterAxisSnap(
    start,
    sign,
    rawDelta,
    candidates,
    axis
  ) {
    const end = start + sign * Math.abs(rawDelta);
    const pool = [...candidates];

    if (snapSettings.grid) {
      pool.push(
        Math.round(end / GRID_SIZE) * GRID_SIZE
      );
    }

    let best = null;

    pool.forEach(candidate => {
      const size = (candidate - start) / sign;
      const distance = Math.abs(candidate - end);

      if (
        size >= 0 &&
        distance <= threshold &&
        (!best || distance < best.distance)
      ) {
        best = {
          end: start + sign * size,
          guide: candidate,
          distance,
          axis
        };
      }
    });

    return best;
  }

  if (constrain) {
    const rawSize = Math.max(
      Math.abs(rawDx),
      Math.abs(rawDy)
    );

    let size = rawSize;
    const proposals = [];

    if (fromCenter) {
      const endX = startPoint.x + signX * rawSize;
      const endY = startPoint.y + signY * rawSize;

      const xPool = [...xs];
      const yPool = [...ys];

      if (snapSettings.grid) {
        xPool.push(
          Math.round(endX / GRID_SIZE) * GRID_SIZE
        );
        yPool.push(
          Math.round(endY / GRID_SIZE) * GRID_SIZE
        );
      }

      xPool.forEach(candidate => {
        const candidateSize = (candidate - startPoint.x) / signX;
        const distance = Math.abs(candidate - endX);

        if (candidateSize >= 0 && distance <= threshold) {
          proposals.push({
            size: candidateSize,
            distance,
            guideX: candidate,
            guideY: null
          });
        }
      });

      yPool.forEach(candidate => {
        const candidateSize = (candidate - startPoint.y) / signY;
        const distance = Math.abs(candidate - endY);

        if (candidateSize >= 0 && distance <= threshold) {
          proposals.push({
            size: candidateSize,
            distance,
            guideX: null,
            guideY: candidate
          });
        }
      });
    } else {
      /*
       * Preserve a perfect square/circle/regular polygon while snapping.
       * Candidate snaps therefore change one shared size rather than changing
       * X and Y independently.
       */
      const endX = startPoint.x + signX * rawSize;
      const endY = startPoint.y + signY * rawSize;
      const centerX = (startPoint.x + endX) / 2;
      const centerY = (startPoint.y + endY) / 2;

      const xPool = [...xs];
      const yPool = [...ys];

      if (snapSettings.grid) {
        xPool.push(
          Math.round(endX / GRID_SIZE) * GRID_SIZE,
          Math.round(centerX / GRID_SIZE) * GRID_SIZE
        );
        yPool.push(
          Math.round(endY / GRID_SIZE) * GRID_SIZE,
          Math.round(centerY / GRID_SIZE) * GRID_SIZE
        );
      }

      xPool.forEach(candidate => {
        const edgeDistance = Math.abs(candidate - endX);
        const edgeSize = (candidate - startPoint.x) / signX;

        if (edgeSize >= 0 && edgeDistance <= threshold) {
          proposals.push({
            size: edgeSize,
            distance: edgeDistance,
            guideX: candidate,
            guideY: null
          });
        }

        const centerDistance = Math.abs(candidate - centerX);
        const centerSize =
          2 * (candidate - startPoint.x) / signX;

        if (centerSize >= 0 && centerDistance <= threshold) {
          proposals.push({
            size: centerSize,
            distance: centerDistance,
            guideX: candidate,
            guideY: null
          });
        }
      });

      yPool.forEach(candidate => {
        const edgeDistance = Math.abs(candidate - endY);
        const edgeSize = (candidate - startPoint.y) / signY;

        if (edgeSize >= 0 && edgeDistance <= threshold) {
          proposals.push({
            size: edgeSize,
            distance: edgeDistance,
            guideX: null,
            guideY: candidate
          });
        }

        const centerDistance = Math.abs(candidate - centerY);
        const centerSize =
          2 * (candidate - startPoint.y) / signY;

        if (centerSize >= 0 && centerDistance <= threshold) {
          proposals.push({
            size: centerSize,
            distance: centerDistance,
            guideX: null,
            guideY: candidate
          });
        }
      });
    }

    proposals.sort(
      (a, b) => a.distance - b.distance
    );

    if (proposals.length) {
      size = proposals[0].size;
      currentSnapGuides = {
        x: proposals[0].guideX,
        y: proposals[0].guideY
      };
    } else {
      currentSnapGuides = {
        x: null,
        y: null
      };
    }

    return {
      x: startPoint.x + signX * size,
      y: startPoint.y + signY * size
    };
  }

  if (fromCenter) {
    const xSnap = bestCenterAxisSnap(
      startPoint.x,
      signX,
      rawDx,
      xs,
      "x"
    );

    const ySnap = bestCenterAxisSnap(
      startPoint.y,
      signY,
      rawDy,
      ys,
      "y"
    );

    currentSnapGuides = {
      x: xSnap?.guide ?? null,
      y: ySnap?.guide ?? null
    };

    return {
      x: xSnap?.end ?? point.x,
      y: ySnap?.end ?? point.y
    };
  }

  const xSnap = bestCornerAxisSnap(
    startPoint.x,
    point.x,
    xs,
    "x"
  );

  const ySnap = bestCornerAxisSnap(
    startPoint.y,
    point.y,
    ys,
    "y"
  );

  currentSnapGuides = {
    x: xSnap?.guide ?? null,
    y: ySnap?.guide ?? null
  };

  return {
    x: xSnap?.end ?? point.x,
    y: ySnap?.end ?? point.y
  };
}

function selectedBoundsAtDelta(dx, dy) {
  if (!dragOffset?.originals?.length) return null;

  const bounds = dragOffset.originals.map(item => {
    const box = item.element.getBBox();
    return {
      left: box.x + item.tx + dx,
      top: box.y + item.ty + dy,
      right: box.x + item.tx + dx + box.width,
      bottom: box.y + item.ty + dy + box.height
    };
  });

  return {
    left: Math.min(...bounds.map(b => b.left)),
    top: Math.min(...bounds.map(b => b.top)),
    right: Math.max(...bounds.map(b => b.right)),
    bottom: Math.max(...bounds.map(b => b.bottom))
  };
}

function snapMoveDelta(dx, dy) {
  resetSmartGuideData();

  const bounds = selectedBoundsAtDelta(dx, dy);
  if (!bounds) return { dx, dy };

  const threshold = snapThreshold();
  const excluded = dragOffset.originals.map(item => item.element);
  const { xs, ys } = snapCandidateValues(excluded);

  let bestDx = null;
  let bestDxDistance = threshold + 1;
  let guideX = null;

  let bestDy = null;
  let bestDyDistance = threshold + 1;
  let guideY = null;

  const movingXs = [bounds.left, bounds.right, (bounds.left + bounds.right) / 2];
  const movingYs = [bounds.top, bounds.bottom, (bounds.top + bounds.bottom) / 2];

  if (snapSettings.grid) {
    movingXs.forEach(value => {
      const candidate = Math.round(value / GRID_SIZE) * GRID_SIZE;
      const delta = candidate - value;
      if (Math.abs(delta) < bestDxDistance) {
        bestDx = delta;
        bestDxDistance = Math.abs(delta);
        guideX = candidate;
      }
    });

    movingYs.forEach(value => {
      const candidate = Math.round(value / GRID_SIZE) * GRID_SIZE;
      const delta = candidate - value;
      if (Math.abs(delta) < bestDyDistance) {
        bestDy = delta;
        bestDyDistance = Math.abs(delta);
        guideY = candidate;
      }
    });
  }

  xs.forEach(candidate => {
    movingXs.forEach(value => {
      const delta = candidate - value;
      const distance = Math.abs(delta);
      if (distance <= threshold && distance < bestDxDistance) {
        bestDx = delta;
        bestDxDistance = distance;
        guideX = candidate;
      }
    });
  });

  ys.forEach(candidate => {
    movingYs.forEach(value => {
      const delta = candidate - value;
      const distance = Math.abs(delta);
      if (distance <= threshold && distance < bestDyDistance) {
        bestDy = delta;
        bestDyDistance = distance;
        guideY = candidate;
      }
    });
  });

  let snappedDx =
    dx +
    (
      bestDx !== null &&
      bestDxDistance <= threshold
        ? bestDx
        : 0
    );

  let snappedDy =
    dy +
    (
      bestDy !== null &&
      bestDyDistance <= threshold
        ? bestDy
        : 0
    );

  let snappedBounds =
    selectedBoundsAtDelta(
      snappedDx,
      snappedDy
    );

  const spacing =
    smartEqualSpacingSnap(
      snappedBounds,
      excluded
    );

  if (
    spacing?.horizontal?.adjustment &&
    Math.abs(
      spacing.horizontal.adjustment
    ) <= threshold * 2.25 &&
    (
      bestDx === null ||
      bestDxDistance >
        Math.abs(
          spacing.horizontal.adjustment
        )
    )
  ) {
    snappedDx +=
      spacing.horizontal.adjustment;
  }

  if (
    spacing?.vertical?.adjustment &&
    Math.abs(
      spacing.vertical.adjustment
    ) <= threshold * 2.25 &&
    (
      bestDy === null ||
      bestDyDistance >
        Math.abs(
          spacing.vertical.adjustment
        )
    )
  ) {
    snappedDy +=
      spacing.vertical.adjustment;
  }

  snappedBounds =
    selectedBoundsAtDelta(
      snappedDx,
      snappedDy
    );

  currentSnapGuides = {
    x:
      bestDx !== null &&
      bestDxDistance <= threshold
        ? guideX
        : null,
    y:
      bestDy !== null &&
      bestDyDistance <= threshold
        ? guideY
        : null
  };

  if (
    snapSettings.smartGuides &&
    currentSnapGuides.x !== null
  ) {
    pushSmartGuideLine(
      currentSnapGuides.x,
      0,
      currentSnapGuides.x,
      canvasHeight,
      "alignment"
    );
  }

  if (
    snapSettings.smartGuides &&
    currentSnapGuides.y !== null
  ) {
    pushSmartGuideLine(
      0,
      currentSnapGuides.y,
      canvasWidth,
      currentSnapGuides.y,
      "alignment"
    );
  }

  if (
    currentSnapGuides.x !== null &&
    currentSnapGuides.y !== null
  ) {
    pushSmartGuideIntersection(
      currentSnapGuides.x,
      currentSnapGuides.y
    );
  }

  const displayedSpacing =
    smartEqualSpacingSnap(
      snappedBounds,
      excluded
    );

  addEqualSpacingVisuals(
    snappedBounds,
    displayedSpacing
  );

  addMoveDistanceReadout(
    snappedBounds,
    snappedDx,
    snappedDy
  );

  return {
    dx: snappedDx,
    dy: snappedDy
  };
}


function clearRenderedSmartGuides() {
  selectionOverlay
    .querySelectorAll(
      ".snap-guide, .smart-guide, .smart-guide-label, .smart-guide-intersection"
    )
    .forEach(
      node =>
        node.remove()
    );
}


function drawSnapGuides() {
  clearRenderedSmartGuides();

  if (
    !snapSettings.smartGuides
  ) {
    if (currentSnapGuides.x !== null) {
      selectionOverlay.appendChild(svgEl("line", {
        x1: currentSnapGuides.x,
        y1: 0,
        x2: currentSnapGuides.x,
        y2: canvasHeight,
        class: "snap-guide"
      }));
    }

    if (currentSnapGuides.y !== null) {
      selectionOverlay.appendChild(svgEl("line", {
        x1: 0,
        y1: currentSnapGuides.y,
        x2: canvasWidth,
        y2: currentSnapGuides.y,
        class: "snap-guide"
      }));
    }

    return;
  }

  const renderedLines =
    [...currentSmartGuideData.lines];

  const hasVerticalAlignment =
    currentSnapGuides.x !== null &&
    renderedLines.some(
      line =>
        Math.abs(line.x1 - currentSnapGuides.x) < 0.001 &&
        Math.abs(line.x2 - currentSnapGuides.x) < 0.001
    );

  const hasHorizontalAlignment =
    currentSnapGuides.y !== null &&
    renderedLines.some(
      line =>
        Math.abs(line.y1 - currentSnapGuides.y) < 0.001 &&
        Math.abs(line.y2 - currentSnapGuides.y) < 0.001
    );

  /*
   * Some shape-construction branches calculate the correct snap and set
   * currentSnapGuides directly without adding Smart Guide metadata.
   * Synthesize the visible guide here so every snapping path gets the same
   * visual feedback.
   */
  if (
    currentSnapGuides.x !== null &&
    !hasVerticalAlignment
  ) {
    renderedLines.push({
      x1: currentSnapGuides.x,
      y1: 0,
      x2: currentSnapGuides.x,
      y2: canvasHeight,
      kind: "alignment"
    });
  }

  if (
    currentSnapGuides.y !== null &&
    !hasHorizontalAlignment
  ) {
    renderedLines.push({
      x1: 0,
      y1: currentSnapGuides.y,
      x2: canvasWidth,
      y2: currentSnapGuides.y,
      kind: "alignment"
    });
  }

  renderedLines.forEach(
    line => {
      selectionOverlay.appendChild(
        svgEl(
          "line",
          {
            x1: line.x1,
            y1: line.y1,
            x2: line.x2,
            y2: line.y2,
            class:
              `smart-guide smart-guide-${line.kind}`
          }
        )
      );
    }
  );

  const renderedIntersections =
    [...currentSmartGuideData.intersections];

  if (
    currentSnapGuides.x !== null &&
    currentSnapGuides.y !== null &&
    !renderedIntersections.some(
      point =>
        Math.abs(point.x - currentSnapGuides.x) < 0.001 &&
        Math.abs(point.y - currentSnapGuides.y) < 0.001
    )
  ) {
    renderedIntersections.push({
      x: currentSnapGuides.x,
      y: currentSnapGuides.y
    });
  }

  renderedIntersections.forEach(
    point => {
      selectionOverlay.appendChild(
        svgEl(
          "circle",
          {
            cx: point.x,
            cy: point.y,
            r:
              4 /
              Math.max(
                zoom,
                0.05
              ),
            class:
              "smart-guide-intersection"
          }
        )
      );
    }
  );

  currentSmartGuideData.labels.forEach(
    label => {
      const group =
        svgEl(
          "g",
          {
            class:
              `smart-guide-label smart-guide-label-${label.kind}`,
            "pointer-events":
              "none"
          }
        );

      const text =
        svgEl(
          "text",
          {
            x: label.x,
            y: label.y,
            "text-anchor":
              "middle",
            "dominant-baseline":
              "central"
          }
        );

      text.textContent =
        label.text;

      group.appendChild(
        text
      );

      selectionOverlay.appendChild(
        group
      );

      try {
        const box =
          text.getBBox();

        const background =
          svgEl(
            "rect",
            {
              x:
                box.x -
                5 /
                Math.max(
                  zoom,
                  0.05
                ),
              y:
                box.y -
                3 /
                Math.max(
                  zoom,
                  0.05
                ),
              width:
                box.width +
                10 /
                Math.max(
                  zoom,
                  0.05
                ),
              height:
                box.height +
                6 /
                Math.max(
                  zoom,
                  0.05
                ),
              rx:
                3 /
                Math.max(
                  zoom,
                  0.05
                ),
              class:
                "smart-guide-label-bg"
            }
          );

        group.insertBefore(
          background,
          text
        );
      } catch {}
    }
  );
}

function clearSnapGuides() {
  currentSnapGuides = {
    x: null,
    y: null
  };

  resetSmartGuideData();

  clearRenderedSmartGuides();
}

function updateSnapMenuChecks() {
  const map = {
    "smart-guides": snapSettings.smartGuides,
    "snap-grid": snapSettings.grid,
    "snap-guides": snapSettings.guides,
    "snap-object-edges": snapSettings.objectEdges,
    "snap-object-centers": snapSettings.objectCenters,
    "snap-canvas-edges": snapSettings.canvasEdges,
    "snap-canvas-center": snapSettings.canvasCenter,
    "snap-rotation": snapSettings.rotation
  };

  Object.entries(map).forEach(([command, enabled]) => {
    document.querySelectorAll(`[data-command="${command}"]`).forEach(button => {
      button.classList.toggle("snap-off", !enabled);
      button.setAttribute("aria-pressed", enabled ? "true" : "false");
    });
  });
}

function toggleSnapSetting(key) {
  snapSettings[key] = !snapSettings[key];

  if (
    key === "smartGuides" &&
    !snapSettings.smartGuides
  ) {
    clearSnapGuides();
  }

  updateSnapMenuChecks();
  scheduleAutosave();
}


const APPLICATION_THEME_KEY =
  "vectorStudio.applicationTheme";

function normalizeApplicationTheme(value) {
  return [
    "dark",
    "light",
    "high-contrast"
  ].includes(value)
    ? value
    : "dark";
}

function updateThemeMenuChecks() {
  document
    .querySelectorAll(
      "[data-command^='theme-']"
    )
    .forEach(button => {
      const commandTheme =
        button.dataset.command
          .replace(
            /^theme-/,
            ""
          );

      const check =
        button.querySelector(
          ".theme-check"
        );

      if (check) {
        check.textContent =
          commandTheme ===
          applicationTheme
            ? "✓"
            : "";
      }

      button.setAttribute(
        "aria-pressed",
        commandTheme ===
          applicationTheme
          ? "true"
          : "false"
      );
    });
}

function applicationThemeRulerPalette() {
  if (
    applicationTheme ===
    "light"
  ) {
    return {
      background: "#e9ebef",
      border: "#bfc5ce",
      major: "#525b68",
      minor: "#949ba5",
      text: "#414a57",
      origin: "#6d28d9"
    };
  }

  if (
    applicationTheme ===
    "high-contrast"
  ) {
    return {
      background: "#000000",
      border: "#ffffff",
      major: "#ffffff",
      minor: "#ffffff",
      text: "#ffffff",
      origin: "#ffeb00"
    };
  }

  return null;
}

function setApplicationTheme(
  theme,
  options = {}
) {
  applicationTheme =
    normalizeApplicationTheme(
      theme
    );

  document.body.dataset.theme =
    applicationTheme;

  if (options.persist !== false) {
    try {
      localStorage.setItem(
        APPLICATION_THEME_KEY,
        applicationTheme
      );
    } catch {}
  }

  updateThemeMenuChecks();

  requestAnimationFrame(() => {
    renderRulers();
    renderGuides();
    positionSelectionQuickMenu();
  });
}

function initializeApplicationTheme() {
  let storedTheme = "dark";

  try {
    storedTheme =
      localStorage.getItem(
        APPLICATION_THEME_KEY
      ) || "dark";
  } catch {}

  setApplicationTheme(
    storedTheme,
    { persist: false }
  );
}

function pointerPosition(event) {
  const p = svg.createSVGPoint();
  p.x = event.clientX;
  p.y = event.clientY;
  return p.matrixTransform(svg.getScreenCTM().inverse());
}


let openToolFamily = null;
let toolFamilyPressTimer = null;

function closeToolFlyouts() {
  document
    .querySelectorAll(
      ".tool-family.open"
    )
    .forEach(
      family => {
        family.classList.remove(
          "open"
        );

        family
          .querySelector(
            ".tool-family-primary"
          )
          ?.setAttribute(
            "aria-expanded",
            "false"
          );
      }
    );

  openToolFamily =
    null;
}

function openToolFlyout(
  family
) {
  if (
    !family ||
    !family.querySelector(
      ".tool-flyout"
    )
  ) {
    return;
  }

  closeToolFlyouts();

  family.classList.add(
    "open"
  );

  family
    .querySelector(
      ".tool-family-primary"
    )
    ?.setAttribute(
      "aria-expanded",
      "true"
    );

  openToolFamily =
    family;
}

function promoteToolFamilyItem(
  item
) {
  const family =
    item.closest(
      ".tool-family"
    );

  const primary =
    family?.querySelector(
      ".tool-family-primary"
    );

  if (
    !family ||
    !primary ||
    item === primary
  ) {
    return;
  }

  if (item.dataset.tool) {
    primary.dataset.tool =
      item.dataset.tool;

    delete primary.dataset.command;
  } else if (
    item.dataset.command
  ) {
    primary.dataset.command =
      item.dataset.command;

    delete primary.dataset.tool;
  }

  primary.title =
    item.title;

  const sourceSvg =
    item.querySelector(
      "svg"
    );

  const currentSvg =
    primary.querySelector(
      "svg"
    );

  if (
    sourceSvg &&
    currentSvg
  ) {
    currentSvg.replaceWith(
      sourceSvg.cloneNode(
        true
      )
    );
  }

  [
    "radial-repeat-tool",
    "repeat-grid-tool",
    "path-repeat-tool",
    "art-brush-tool",
    "three-d-tool",
    "perspective-tool",
    "advanced-transform-tool"
  ].forEach(
    className =>
      primary.classList.toggle(
        className,
        item.classList.contains(
          className
        )
      )
  );
}

document.addEventListener(
  "pointerdown",
  event => {
    const primary =
      event.target.closest(
        ".tool-family-primary"
      );

    if (primary) {
      const family =
        primary.closest(
          ".tool-family"
        );

      if (
        family?.querySelector(
          ".tool-flyout"
        )
      ) {
        clearTimeout(
          toolFamilyPressTimer
        );

        toolFamilyPressTimer =
          setTimeout(
            () =>
              openToolFlyout(
                family
              ),
            350
          );
      }

      return;
    }

    if (
      !event.target.closest(
        ".tool-flyout"
      )
    ) {
      closeToolFlyouts();
    }
  },
  true
);

document.addEventListener(
  "pointerup",
  () =>
    clearTimeout(
      toolFamilyPressTimer
    ),
  true
);

document.addEventListener(
  "pointercancel",
  () =>
    clearTimeout(
      toolFamilyPressTimer
    ),
  true
);

document.addEventListener(
  "contextmenu",
  event => {
    const primary =
      event.target.closest(
        ".tool-family-primary"
      );

    const family =
      primary?.closest(
        ".tool-family"
      );

    if (
      family?.querySelector(
        ".tool-flyout"
      )
    ) {
      event.preventDefault();

      openToolFlyout(
        family
      );
    }
  }
);

document.addEventListener(
  "click",
  event => {
    const item =
      event.target.closest(
        ".tool-flyout .tool"
      );

    if (!item) {
      return;
    }

    promoteToolFamilyItem(
      item
    );

    closeToolFlyouts();
  },
  true
);

function setTool(tool) {
  closeCanvasContextMenu();
  closeCanvasTabContextMenu();

  if (
    polygonSidesModal &&
    !polygonSidesModal.hidden &&
    tool !== "polygon"
  ) {
    cancelPolygonSidesSetup();
  }

  if (tool !== "pen") {
    clearPenContinuationPreview();
  }

  if (
    tool !== "freeDraw" &&
    freeDrawPointerId !== null
  ) {
    cancelFreeDrawStroke();
  }

  if (activeTextEdit && tool !== "text") {
    finishTextEditing(true);
  }

  selectionPanDrag = null;

  if (activeTool === "pen" && tool !== "pen" && activePath) {
    finishPath();
  }

  const previousTool = activeTool;

  activeTool = tool;

  if (
    tool === "vertex" &&
    previousTool !== "vertex"
  ) {
    /*
     * Preserve an existing vertex registry when another feature (such as
     * Constraints) re-activates Vertex mode. A fresh Selection -> Vertex
     * transition still starts with no anchor selection.
     */
    if (
      previousTool === "select"
    ) {
      selectedVertexRefs = [];
      selectedAnchorIndices =
        new Set();
      selectedAnchorIndex =
        null;
    }
  }

  if (tool !== "shapeBuilder") {
    shapeBuilderHoverRegion = null;
    shapeBuilderAltHeld = false;
    clearShapeBuilderHover();
    document.querySelector("#shapeBuilderSubtractCursor")?.remove();
    resetShapeBuilderRegions();
  }
  tools.forEach(button => {
    button.classList.toggle("active", button.dataset.tool === tool);
  });

  const names = {
    select: "Selection Tool",
    vertex: "Vertex Selection Tool",
    pen: "Pen Tool",
    freeDraw: "Free Draw Tool",
    text: "Text Tool",
    shapeBuilder: "Shape Builder Tool",
    rect: "Rectangle Tool",
    ellipse: "Ellipse Tool",
    polygon: "Polygon (N-gon) Tool",
    triangle: "Triangle Tool",
    pentagon: "Pentagon Tool",
    hexagon: "Hexagon Tool",
    star: "Star Tool",
    line: "Line Tool"
  };

  toolStatus.textContent =
    perspective2State.visible
      ? `${names[tool] || tool} • Perspective grid on`
      : names[tool] || tool;

  if (
    tool === "shapeBuilder"
  ) {
    updateShapeBuilderTopologyStatus();
  }

  svg.style.cursor =
    tool === "select"
      ? "default"
      : tool === "vertex"
        ? "default"
        : "crosshair";

  drawSelection();
  drawPerspective2Grid();

  if (
    !["select", "vertex"].includes(
      tool
    )
  ) {
    selectionQuickMenu.hidden =
      true;
  }
}

tools.forEach(button => {
  button.addEventListener("click", () => setTool(button.dataset.tool));
});

freeDrawSmoothing?.addEventListener(
  "input",
  () => {
    updateFreeDrawSmoothingLabel();

    try {
      localStorage.setItem(
        FREE_DRAW_SMOOTHING_KEY,
        String(
          freeDrawSmoothingAmount()
        )
      );
    } catch {}
  }
);

freeDrawShapeDetection?.addEventListener(
  "change",
  () => {
    try {
      localStorage.setItem(
        FREE_DRAW_SHAPE_DETECTION_KEY,
        freeDrawShapeDetection.checked
          ? "true"
          : "false"
      );
    } catch {}
  }
);

function createBaseElement(tag) {
  const element = document.createElementNS(SVG_NS, tag);
  objectCounter++;
  element.dataset.object = "true";
  element.dataset.name = `${capitalize(tag)} ${objectCounter}`;
  element.dataset.tx = 0;
  element.dataset.ty = 0;
  element.dataset.rotation = 0;
  element.dataset.hidden = "false";
  element.dataset.locked = "false";
  element.setAttribute("stroke", stroke.value);
  element.setAttribute("stroke-width", strokeWidth.value);
  element.dataset.strokeProfile =
    normalizeStrokeProfile(
      strokeProfile?.value ||
      "uniform"
    );
  element.setAttribute("fill-opacity", Number(fillOpacity.value) / 100);
  element.setAttribute("stroke-opacity", Number(strokeOpacity.value) / 100);
  applyAdvancedStroke(element);
  element.setAttribute("vector-effect", "non-scaling-stroke");
  return element;
}



function regularPolygonPoints(
  centerX,
  centerY,
  radiusX,
  radiusY,
  sides,
  startAngle = -90
) {
  const count =
    Math.max(
      3,
      Math.min(
        64,
        Math.round(
          Number(sides) || 3
        )
      )
    );

  const points = [];

  for (
    let index = 0;
    index < count;
    index += 1
  ) {
    const angle =
      (
        startAngle +
        index * (360 / count)
      ) *
      Math.PI /
      180;

    points.push(
      `${centerX + Math.cos(angle) * radiusX},${centerY + Math.sin(angle) * radiusY}`
    );
  }

  return points.join(" ");
}

function standardShapePoints(type, x, y, width, height, sidesOverride = null) {
  const cx = x + width / 2;
  const cy = y + height / 2;
  const rx = width / 2;
  const ry = height / 2;

  const configs = {
    triangle: { sides: 3, inner: null, start: -90 },
    pentagon: { sides: 5, inner: null, start: -90 },
    hexagon: { sides: 6, inner: null, start: -90 },
    star: { sides: 5, inner: 0.45, start: -90 },
    ngon: {
      sides: Math.max(
        3,
        Math.min(
          64,
          Number(sidesOverride) || 5
        )
      ),
      inner: null,
      start: -90
    }
  };

  const config = configs[type];
  if (!config) return "";

  if (!config.inner) {
    return regularPolygonPoints(
      cx,
      cy,
      rx,
      ry,
      config.sides,
      config.start
    );
  }

  const count =
    config.sides * 2;

  const points = [];

  for (
    let i = 0;
    i < count;
    i++
  ) {
    const isInner =
      i % 2 === 1;

    const radiusX =
      isInner
        ? rx * config.inner
        : rx;

    const radiusY =
      isInner
        ? ry * config.inner
        : ry;

    const angle =
      (
        config.start +
        i * (360 / count)
      ) *
      Math.PI /
      180;

    points.push(
      `${cx + Math.cos(angle) * radiusX},${cy + Math.sin(angle) * radiusY}`
    );
  }

  return points.join(" ");
}

function updateStandardPolygon(element, x, y, width, height) {
  const type = element.dataset.shapeType;
  const sides =
    type === "ngon"
      ? Number(element.dataset.sides) || 5
      : null;

  element.setAttribute(
    "points",
    standardShapePoints(
      type,
      x,
      y,
      width,
      height,
      sides
    )
  );
}

function normalizeGoogleFontFamily(value) {
  return String(value || "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/\s+/g, " ");
}

function googleFontFamilyFromInput(value) {
  const raw = String(value || "").trim();

  if (!raw) return "";

  try {
    if (/^https?:\/\//i.test(raw)) {
      const url = new URL(raw);

      if (
        url.hostname.includes("fonts.googleapis.com") ||
        url.hostname.includes("fonts.google.com")
      ) {
        const familyParam =
          url.searchParams.get("family");

        if (familyParam) {
          return normalizeGoogleFontFamily(
            familyParam
              .split(":")[0]
              .replace(/\+/g, " ")
          );
        }

        const familyMatch =
          url.pathname.match(/\/specimen\/([^/?#]+)/i);

        if (familyMatch) {
          return normalizeGoogleFontFamily(
            decodeURIComponent(familyMatch[1])
              .replace(/\+/g, " ")
          );
        }
      }
    }
  } catch (error) {
    // Treat malformed URLs as family names.
  }

  return normalizeGoogleFontFamily(raw);
}

function googleFontCssUrl(family) {
  return (
    "https://fonts.googleapis.com/css2?family=" +
    encodeURIComponent(family).replace(/%20/g, "+") +
    ":wght@400;500;600;700&display=swap"
  );
}

function fontsourceSlugForFamily(family) {
  return normalizeGoogleFontFamily(family)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function resolveFontsourceOutlineUrl(
  family,
  weight = "400"
) {
  const slug =
    fontsourceSlugForFamily(family);

  if (!slug) {
    throw new Error(
      "Could not determine a font package name."
    );
  }

  /*
   * Fontsource mirrors the Google Fonts catalogue and exposes static WOFF
   * files that opentype.js can parse directly. This avoids Google Fonts'
   * normal WOFF2 response, which is the main source of outline failures.
   */
  const candidates = [
    `https://cdn.jsdelivr.net/fontsource/fonts/${slug}@5.3.1/latin-${weight}-normal.woff`,
    `https://cdn.jsdelivr.net/fontsource/fonts/${slug}@5.3.0/latin-${weight}-normal.woff`,
    `https://cdn.jsdelivr.net/fontsource/fonts/${slug}@5.2.6/latin-${weight}-normal.woff`
  ];

  for (const url of candidates) {
    try {
      const response =
        await fetch(url, {
          method: "HEAD",
          mode: "cors",
          credentials: "omit"
        });

      if (response.ok) {
        return url;
      }
    } catch (error) {
      // Try the next candidate.
    }
  }

  /*
   * Some CDNs do not support HEAD consistently. Try a lightweight GET as
   * a final package check.
   */
  for (const url of candidates) {
    try {
      const response =
        await fetch(url, {
          mode: "cors",
          credentials: "omit"
        });

      if (response.ok) {
        return url;
      }
    } catch (error) {
      // Continue to the next candidate.
    }
  }

  throw new Error(
    `No outline-readable static WOFF face was found for "${family}".`
  );
}

async function resolveGoogleFontOutlineUrl(
  family,
  weight = "400"
) {
  const normalized =
    normalizeGoogleFontFamily(family);

  const normalizedWeight =
    String(weight || "400");

  const cacheKey =
    `${normalized}:${normalizedWeight}`;

  if (googleFontOutlineSources.has(cacheKey)) {
    return googleFontOutlineSources.get(cacheKey);
  }

  /*
   * Prefer Fontsource's static WOFF mirrors because opentype.js can parse
   * them directly. Google Fonts itself commonly returns WOFF2, which is not
   * consistently parseable in this browser-side outline pipeline.
   */
  try {
    const staticUrl =
      await resolveFontsourceOutlineUrl(
        normalized,
        normalizedWeight
      );

    googleFontOutlineSources.set(
      cacheKey,
      staticUrl
    );

    return staticUrl;
  } catch (fontsourceError) {
    console.warn(
      "Static WOFF lookup failed; trying Google Fonts CSS.",
      normalized,
      fontsourceError
    );
  }

  const cssUrl =
    "https://fonts.googleapis.com/css2?family=" +
    encodeURIComponent(normalized)
      .replace(/%20/g, "+") +
    `:wght@${encodeURIComponent(normalizedWeight)}` +
    "&display=swap";

  const response =
    await fetch(cssUrl, {
      mode: "cors",
      credentials: "omit"
    });

  if (!response.ok) {
    throw new Error(
      `Google Fonts CSS request failed (${response.status}).`
    );
  }

  const css =
    await response.text();

  const sourceMatches =
    [...css.matchAll(
      /src:\s*url\(([^)]+)\)\s*format\(['"]?([^'")]+)['"]?\)/gi
    )];

  /*
   * Only accept formats we can actually parse. Do not claim WOFF2 support.
   */
  const acceptable =
    sourceMatches.find(match => {
      const format =
        String(match[2] || "")
          .toLowerCase();

      return (
        format === "woff" ||
        format === "truetype" ||
        format === "opentype"
      );
    });

  if (!acceptable) {
    throw new Error(
      `Google Fonts only exposed WOFF2 for "${normalized}", and that format cannot be outlined reliably here.`
    );
  }

  const sourceUrl =
    acceptable[1]
      .trim()
      .replace(/^["']|["']$/g, "");

  googleFontOutlineSources.set(
    cacheKey,
    sourceUrl
  );

  return sourceUrl;
}
async function loadGoogleFontOutlineFont(
  family,
  weight = "400"
) {
  const normalized =
    normalizeGoogleFontFamily(family);

  const normalizedWeight =
    String(weight || "400");

  const cacheKey =
    `google:${normalized}:${normalizedWeight}`;

  if (loadedOutlineFonts.has(cacheKey)) {
    return loadedOutlineFonts.get(cacheKey);
  }

  if (typeof opentype === "undefined") {
    throw new Error(
      "Outline engine is unavailable."
    );
  }

  const promise = (async () => {
    const fontUrl =
      await resolveGoogleFontOutlineUrl(
        normalized,
        normalizedWeight
      );

    /*
     * Fetch the actual webfont ourselves. opentype.js can parse ArrayBuffers
     * directly, which avoids relying on its URL-loader behavior and lets us
     * surface clearer CORS/network failures.
     */
    const response =
      await fetch(fontUrl, {
        mode: "cors",
        credentials: "omit"
      });

    if (!response.ok) {
      throw new Error(
        `Font file request failed (${response.status}).`
      );
    }

    const buffer =
      await response.arrayBuffer();

    let font;

    try {
      font =
        opentype.parse(buffer);
    } catch (error) {
      throw new Error(
        `The resolved font file could not be parsed for outlines: ${error.message}`
      );
    }

    if (
      !font ||
      !font.glyphs ||
      font.glyphs.length === 0
    ) {
      throw new Error(
        "The resolved font contained no usable glyph outlines."
      );
    }

    return font;
  })();

  loadedOutlineFonts.set(
    cacheKey,
    promise
  );

  try {
    const font = await promise;

    googleFontOutlineSupport.set(
      normalized,
      true
    );

    return font;
  } catch (error) {
    loadedOutlineFonts.delete(cacheKey);

    googleFontOutlineSupport.set(
      normalized,
      false
    );

    throw error;
  }
}

async function probeGoogleFontOutlineSupport(
  family
) {
  const normalized =
    normalizeGoogleFontFamily(family);

  if (!normalized) return false;

  if (
    googleFontOutlineSupport.has(normalized)
  ) {
    return googleFontOutlineSupport.get(
      normalized
    );
  }

  try {
    const probeWeight =
      selected &&
      isTextElement(selected) &&
      selected.dataset.fontFamily === normalized
        ? selected.dataset.fontWeight || "400"
        : "400";

    await loadGoogleFontOutlineFont(
      normalized,
      probeWeight
    );

    googleFontOutlineSupport.set(
      normalized,
      true
    );

    return true;
  } catch (error) {
    console.warn(
      "Google Font outline probing failed",
      normalized,
      error
    );

    googleFontOutlineSupport.set(
      normalized,
      false
    );

    return false;
  }
}

function ensureFontOption(family, custom = false) {
  const normalized =
    normalizeGoogleFontFamily(family);

  if (!normalized) return null;

  const existing =
    [...textFontFamily.options].find(
      option => option.value === normalized
    );

  if (existing) {
    if (custom) {
      existing.dataset.googleFont = "true";
    }
    return existing;
  }

  const option =
    document.createElement("option");

  option.value = normalized;
  option.textContent =
    custom
      ? `${normalized} · Google`
      : normalized;

  if (custom) {
    option.dataset.googleFont = "true";
  }

  textFontFamily.appendChild(option);
  return option;
}

async function loadGoogleFontFamily(
  family,
  {
    select = false,
    silent = false
  } = {}
) {
  const normalized =
    normalizeGoogleFontFamily(family);

  if (!normalized) {
    throw new Error(
      "Enter a Google Font family name."
    );
  }

  if (!googleFontStylesheets.has(normalized)) {
    const link =
      document.createElement("link");

    link.rel = "stylesheet";
    link.href = googleFontCssUrl(normalized);
    link.dataset.googleFontFamily = normalized;

    const loaded =
      new Promise((resolve, reject) => {
        link.addEventListener(
          "load",
          resolve,
          { once: true }
        );

        link.addEventListener(
          "error",
          () => reject(
            new Error(
              `Could not load Google Font "${normalized}".`
            )
          ),
          { once: true }
        );
      });

    document.head.appendChild(link);

    googleFontStylesheets.set(
      normalized,
      { link, loaded }
    );
  }

  await googleFontStylesheets
    .get(normalized)
    .loaded;

  if (document.fonts?.load) {
    await Promise.all([
      document.fonts.load(
        `400 16px "${normalized}"`
      ),
      document.fonts.load(
        `700 16px "${normalized}"`
      )
    ]);
  }

  customGoogleFonts.set(
    normalized,
    {
      family: normalized,
      cssUrl: googleFontCssUrl(normalized)
    }
  );

  ensureFontOption(normalized, true);

  probeGoogleFontOutlineSupport(
    normalized
  ).then(() => {
    if (
      selectedItems.length === 1 &&
      isTextElement(selected) &&
      selected.dataset.fontFamily ===
        normalized
    ) {
      updateTextPropertiesPanel();
    }
  });

  if (select) {
    textFontFamily.value = normalized;

    if (
      selectedItems.length === 1 &&
      isTextElement(selected)
    ) {
      applyTextPropertyChange(true);
    }
  }

  if (!silent) {
    googleFontMessage.classList.remove(
      "error"
    );

    googleFontMessage.classList.add(
      "success"
    );

    googleFontMessage.textContent =
      `Added ${normalized}.`;
  }

  return normalized;
}

async function addGoogleFontFromInput() {
  const family =
    googleFontFamilyFromInput(
      googleFontInput.value
    );

  googleFontMessage.classList.remove(
    "error",
    "success"
  );

  if (!family) {
    googleFontMessage.classList.add(
      "error"
    );

    googleFontMessage.textContent =
      "Enter a Google Font family name or URL.";
    return;
  }

  googleFontMessage.textContent =
    `Loading ${family}…`;

  addGoogleFontButton.disabled = true;

  try {
    const loadedFamily =
      await loadGoogleFontFamily(
        family,
        { select: true }
      );

    googleFontInput.value =
      loadedFamily;
  } catch (error) {
    console.error(error);

    googleFontMessage.classList.add(
      "error"
    );

    googleFontMessage.textContent =
      error.message ||
      "Could not load that Google Font.";
  } finally {
    addGoogleFontButton.disabled = false;
  }
}

function customGoogleFontsForProject() {
  return [
    ...customGoogleFonts.values()
  ].map(font => ({
    family: font.family,
    cssUrl: font.cssUrl,
    outlineSupported:
      googleFontOutlineSupport.get(
        font.family
      ) === true
  }));
}

function restoreCustomGoogleFonts(fonts) {
  if (!Array.isArray(fonts)) return;

  fonts
    .map(font =>
      normalizeGoogleFontFamily(
        font?.family
      )
    )
    .filter(Boolean)
    .forEach(family => {
      loadGoogleFontFamily(
        family,
        { silent: true }
      ).then(() => {
        /*
         * Re-render after the browser has the actual face so area wrapping
         * and bounding boxes use the imported font metrics.
         */
        [...art.querySelectorAll(
          "text[data-object='true']"
        )]
          .filter(
            element =>
              element.dataset.fontFamily ===
              family
          )
          .forEach(element => {
            renderTextElement(element);
            applyObjectTransform(element);
          });

        drawSelection();
      }).catch(error => {
        console.warn(
          "Could not restore Google Font",
          family,
          error
        );
      });
    });
}

function isTextElement(element) {
  return Boolean(element) && element.tagName === "text";
}

function textValueForElement(element) {
  return element?.dataset.textValue ?? element?.textContent ?? "";
}

function textAlignmentAnchor(align) {
  if (align === "center") return "middle";
  if (align === "right") return "end";
  return "start";
}

function textBaseX(element) {
  const x = Number(element.dataset.textX ?? element.getAttribute("x") ?? 0);
  const width = Number(element.dataset.textBoxWidth || 0);
  const align = element.dataset.textAlign || "left";

  if (element.dataset.textType !== "area") return x;
  if (align === "center") return x + width / 2;
  if (align === "right") return x + width;
  return x;
}

function splitTextIntoWrappedLines(element) {
  const value = textValueForElement(element).replace(/\r/g, "");
  const paragraphs = value.split("\n");

  if (element.dataset.textType !== "area") {
    return paragraphs.length ? paragraphs : [""];
  }

  const width = Math.max(10, Number(element.dataset.textBoxWidth || 160));
  const fontSize = Math.max(1, Number(element.dataset.fontSize || 32));
  const letterSpacing = Number(element.dataset.letterSpacing || 0);
  const family = element.dataset.fontFamily || "Inter";
  const weight = element.dataset.fontWeight || "400";

  const measureCanvas =
    splitTextIntoWrappedLines._canvas ||
    (splitTextIntoWrappedLines._canvas = document.createElement("canvas"));

  const context = measureCanvas.getContext("2d");
  context.font = `${weight} ${fontSize}px "${family}"`;

  const measure = text =>
    context.measureText(text).width +
    Math.max(0, text.length - 1) * letterSpacing;

  const lines = [];

  paragraphs.forEach(paragraph => {
    if (!paragraph) {
      lines.push("");
      return;
    }

    const words = paragraph.split(/\s+/);
    let line = "";

    words.forEach(word => {
      const candidate = line ? `${line} ${word}` : word;

      if (!line || measure(candidate) <= width) {
        line = candidate;
      } else {
        lines.push(line);
        line = word;
      }
    });

    lines.push(line);
  });

  return lines.length ? lines : [""];
}

function renderTextElement(element) {
  if (!isTextElement(element)) return;

  const fontSize = Math.max(1, Number(element.dataset.fontSize || 32));
  const lineHeight = Math.max(0.5, Number(element.dataset.lineHeight || 1.2));
  const letterSpacing = Number(element.dataset.letterSpacing || 0);
  const family = element.dataset.fontFamily || "Inter";
  const weight = element.dataset.fontWeight || "400";
  const align = element.dataset.textAlign || "left";
  const x = textBaseX(element);
  const y = Number(element.dataset.textY ?? element.getAttribute("y") ?? 0);

  element.setAttribute("x", x);
  element.setAttribute("y", y);
  element.setAttribute("font-family", family);
  element.setAttribute("font-size", fontSize);
  element.setAttribute("font-weight", weight);
  element.setAttribute("letter-spacing", letterSpacing);
  element.setAttribute("text-anchor", textAlignmentAnchor(align));
  element.setAttribute("dominant-baseline", "alphabetic");
  element.replaceChildren();

  splitTextIntoWrappedLines(element).forEach((line, index) => {
    const tspan = document.createElementNS(SVG_NS, "tspan");
    tspan.setAttribute("x", x);
    tspan.setAttribute("y", y + index * fontSize * lineHeight);
    tspan.textContent = line || " ";
    element.appendChild(tspan);
  });
}

function createTextElement(position, type = "point", boxWidth = 180) {
  const element = createBaseElement("text");
  element.dataset.name = `Text ${objectCounter}`;
  element.dataset.textType = type;
  element.dataset.textValue = "Text";
  element.dataset.textX = String(position.x);
  element.dataset.textY = String(position.y);
  element.dataset.textBoxWidth = String(Math.max(20, boxWidth));
  element.dataset.fontFamily = textFontFamily.value || "Inter";
  element.dataset.fontWeight = textFontWeight.value || "400";
  element.dataset.fontSize = String(Number(textFontSize.value || 32));
  element.dataset.lineHeight = String(Number(textLineHeight.value || 1.2));
  element.dataset.letterSpacing = String(Number(textLetterSpacing.value || 0));
  element.dataset.textAlign = textAlign.value || "left";
  element.dataset.scaleX = "1";
  element.dataset.scaleY = "1";
  element.setAttribute("fill", fill.value);
  element.setAttribute("stroke", "none");
  element.setAttribute("stroke-width", 0);
  renderTextElement(element);
  art.appendChild(element);
  return element;
}

function canvasPointToClient(point) {
  const p = svg.createSVGPoint();
  p.x = point.x;
  p.y = point.y;
  const matrix = svg.getScreenCTM();
  if (!matrix) return { x: point.x, y: point.y };
  const t = p.matrixTransform(matrix);
  return { x: t.x, y: t.y };
}

function resolvedTextEditorColor(element) {
  const fillValue = element.getAttribute("fill") || "#000000";

  if (fillValue.startsWith("url(")) {
    return "#111111";
  }

  return fillValue === "none" ? "#111111" : fillValue;
}

function textEditorBaselineOffset(element) {
  const fontSize = Math.max(
    1,
    Number(element.dataset.fontSize || 32)
  );

  const lineHeight = Math.max(
    0.5,
    Number(element.dataset.lineHeight || 1.2)
  );

  const family =
    element.dataset.fontFamily || "Inter";

  const weight =
    element.dataset.fontWeight || "400";

  const measureCanvas =
    textEditorBaselineOffset._canvas ||
    (
      textEditorBaselineOffset._canvas =
        document.createElement("canvas")
    );

  const context =
    measureCanvas.getContext("2d");

  context.font =
    `${weight} ${fontSize}px "${family}"`;

  const metrics =
    context.measureText("Hg");

  const ascent =
    metrics.actualBoundingBoxAscent ||
    fontSize * 0.8;

  const lineBoxHeight =
    fontSize * lineHeight;

  return (
    (lineBoxHeight - fontSize) / 2 +
    ascent
  );
}

function positionTextEditorOverlay(element) {
  if (!element || textEditorOverlay.hidden) return;

  const fontSize = Math.max(
    1,
    Number(element.dataset.fontSize || 32)
  );

  const lineHeight = Math.max(
    0.5,
    Number(element.dataset.lineHeight || 1.2)
  );

  const letterSpacing =
    Number(element.dataset.letterSpacing || 0);

  const align =
    element.dataset.textAlign || "left";

  const textType =
    element.dataset.textType || "point";

  const boxWidth = Math.max(
    20,
    Number(element.dataset.textBoxWidth || 180)
  );

  const baselineY =
    Number(
      element.dataset.textY ??
      element.getAttribute("y") ??
      0
    );

  const box = element.getBBox();

  /*
   * Work entirely in the text element's own SVG coordinate system.
   * element.getScreenCTM() then maps that exact local coordinate system
   * through object translation, rotation, scale, canvas zoom and pan.
   */
  const storedTextX =
    Number(
      element.dataset.editAnchorX ??
      element.dataset.textX ??
      element.getAttribute("x") ??
      0
    );

  const isVisuallyEmpty =
    textValueForElement(element).length === 0;

  const localLeft =
    textType === "area"
      ? storedTextX
      : isVisuallyEmpty
        ? storedTextX
        : box.x;

  const localTop =
    baselineY -
    textEditorBaselineOffset(element);

  const localWidth =
    textType === "area"
      ? boxWidth
      : isVisuallyEmpty
        ? Math.max(fontSize * 0.6, 2)
        : Math.max(
            box.width + fontSize * 0.45,
            fontSize * 0.5,
            2
          );

  const renderedLineCount =
    Math.max(
      1,
      splitTextIntoWrappedLines(element).length
    );

  const localHeight =
    Math.max(
      fontSize * lineHeight,
      renderedLineCount *
        fontSize *
        lineHeight
    );

  const matrix =
    element.getScreenCTM();

  if (!matrix) return;

  /*
   * The textarea is fixed to the viewport. Giving it the SVG element's
   * complete screen matrix means its origin, scale and rotation are identical
   * to the hidden SVG text while editing.
   */
  textEditorOverlay.style.left = "0px";
  textEditorOverlay.style.top = "0px";
  textEditorOverlay.style.width =
    `${localWidth}px`;
  textEditorOverlay.style.height =
    `${localHeight}px`;

  textEditorOverlay.style.transform =
    `matrix(${matrix.a}, ${matrix.b}, ${matrix.c}, ${matrix.d}, ${matrix.e}, ${matrix.f}) ` +
    `translate(${localLeft}px, ${localTop}px)`;

  textEditorOverlay.style.transformOrigin =
    "0 0";

  textEditorOverlay.style.fontFamily =
    element.dataset.fontFamily || "Inter";

  textEditorOverlay.style.fontWeight =
    element.dataset.fontWeight || "400";

  textEditorOverlay.style.fontSize =
    `${fontSize}px`;

  textEditorOverlay.style.lineHeight =
    String(lineHeight);

  textEditorOverlay.style.letterSpacing =
    `${letterSpacing}px`;

  textEditorOverlay.style.textAlign =
    align;

  textEditorOverlay.style.color =
    resolvedTextEditorColor(element);

  textEditorOverlay.style.opacity =
    element.getAttribute("fill-opacity") || "1";
}
function beginTextEditing(element) {
  if (!isTextElement(element)) return;

  if (activeTextEdit && activeTextEdit !== element) {
    finishTextEditing(true);
  }

  activeTextEdit = element;

  if (!element.dataset.editAnchorX) {
    element.dataset.editAnchorX =
      String(
        Number(
          element.dataset.textX ??
          element.getAttribute("x") ??
          0
        )
      );
  }

  selectElement(element);
  selectionQuickMenu.hidden = true;
  textEditorOverlay.value = textValueForElement(element);
  textEditorOverlay.hidden = false;
  element.style.visibility = "hidden";
  positionTextEditorOverlay(element);

  requestAnimationFrame(() => {
    textEditorOverlay.focus();

    const end = textEditorOverlay.value.length;
    textEditorOverlay.setSelectionRange(end, end);
  });
}

function finishTextEditing(commit = true) {
  if (!activeTextEdit) return;

  const element = activeTextEdit;

  if (commit && element.isConnected) {
    element.dataset.textValue = textEditorOverlay.value || "";
    renderTextElement(element);
  }

  element.style.removeProperty("visibility");
  delete element.dataset.editAnchorX;
  textEditorOverlay.hidden = true;
  activeTextEdit = null;
  drawSelection();
  renderLayers();
  updatePropertyControls();

  if (commit) recordHistory({ label: "Text Edited", detail: "Text content changed" });
}

function updateTextPropertiesPanel() {
  const element =
    selectedItems.length === 1 && isTextElement(selected)
      ? selected
      : null;

  if (!element) {
    textPropertiesControls.hidden = true;
    textPropertiesEmpty.hidden = false;
    return;
  }

  textPropertiesControls.hidden = false;
  textPropertiesEmpty.hidden = true;
  const elementFontFamily =
    element.dataset.fontFamily || "Inter";

  ensureFontOption(
    elementFontFamily,
    customGoogleFonts.has(
      elementFontFamily
    )
  );

  textFontFamily.value =
    elementFontFamily;

  textFontWeight.value =
    element.dataset.fontWeight || "400";
  textFontSize.value = Number(element.dataset.fontSize || 32);
  textLineHeight.value = Number(element.dataset.lineHeight || 1.2);
  textLetterSpacing.value = Number(element.dataset.letterSpacing || 0);
  textAlign.value = element.dataset.textAlign || "left";

  const selectedFamily =
    element.dataset.fontFamily || "Inter";

  const builtInSupported =
    ["Inter", "Roboto"].includes(
      selectedFamily
    );

  const imported =
    customGoogleFonts.has(
      selectedFamily
    );

  const importedSupport =
    googleFontOutlineSupport.get(
      selectedFamily
    );

  const supported =
    builtInSupported ||
    (
      imported &&
      importedSupport === true
    );

  convertTextToOutlinesButton.disabled =
    !supported;

  if (builtInSupported) {
    textOutlineHint.textContent =
      "Outline conversion supports this font.";
  } else if (importedSupport === true) {
    textOutlineHint.textContent =
      "Imported Google Font can be converted to outlines.";
  } else if (
    imported &&
    importedSupport === false
  ) {
    textOutlineHint.textContent =
      "This Google Font loaded for display, but no outline-readable WOFF/TTF/OTF face could be resolved.";
  } else if (imported) {
    textOutlineHint.textContent =
      "Checking outline support for this Google Font…";

    probeGoogleFontOutlineSupport(
      selectedFamily
    ).then(() => {
      if (
        selected &&
        selected.dataset.fontFamily ===
          selectedFamily
      ) {
        updateTextPropertiesPanel();
      }
    });
  } else {
    textOutlineHint.textContent =
      "Choose Inter, Roboto, or import a Google Font.";
  }
}

function applyTextPropertyChange(record = false) {
  if (selectedItems.length !== 1 || !isTextElement(selected)) return;

  selected.dataset.fontFamily = textFontFamily.value;
  selected.dataset.fontWeight = textFontWeight.value;
  selected.dataset.fontSize = String(Math.max(1, Number(textFontSize.value || 32)));
  selected.dataset.lineHeight = String(Math.max(0.5, Number(textLineHeight.value || 1.2)));
  selected.dataset.letterSpacing = String(Number(textLetterSpacing.value || 0));
  selected.dataset.textAlign = textAlign.value;

  renderTextElement(selected);
  applyObjectTransform(selected);
  drawSelection();
  updateTransformPanel();
  updateTextPropertiesPanel();

  if (activeTextEdit === selected) positionTextEditorOverlay(selected);
  if (record) recordHistory();
}

[textFontFamily, textFontWeight, textFontSize, textLineHeight, textLetterSpacing, textAlign]
  .forEach(control => {
    control.addEventListener("input", () => applyTextPropertyChange(false));
    control.addEventListener("change", () => applyTextPropertyChange(true));
  });

addGoogleFontButton.addEventListener(
  "click",
  addGoogleFontFromInput
);

googleFontInput.addEventListener(
  "keydown",
  event => {
    if (event.key === "Enter") {
      event.preventDefault();
      addGoogleFontFromInput();
    }
  }
);

editTextContentButton.addEventListener("click", () => {
  if (isTextElement(selected)) beginTextEditing(selected);
});

textEditorOverlay.addEventListener("input", () => {
  if (!activeTextEdit) return;
  activeTextEdit.dataset.textValue = textEditorOverlay.value;
  renderTextElement(activeTextEdit);
  positionTextEditorOverlay(activeTextEdit);
});

textEditorOverlay.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    event.preventDefault();
    finishTextEditing(false);
    return;
  }

  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    finishTextEditing(true);
    return;
  }

  if (
    event.key === "Enter" &&
    activeTextEdit?.dataset.textType === "point" &&
    !event.shiftKey
  ) {
    event.preventDefault();
    finishTextEditing(true);
  }
});

textEditorOverlay.addEventListener("blur", () => {
  if (activeTextEdit) finishTextEditing(true);
});

const outlineFontUrls = {
  Inter: {
    "400": "https://cdn.jsdelivr.net/fontsource/fonts/inter@5.3.0/latin-400-normal.woff",
    "500": "https://cdn.jsdelivr.net/fontsource/fonts/inter@5.3.0/latin-500-normal.woff",
    "600": "https://cdn.jsdelivr.net/fontsource/fonts/inter@5.3.0/latin-600-normal.woff",
    "700": "https://cdn.jsdelivr.net/fontsource/fonts/inter@5.3.0/latin-700-normal.woff"
  },
  Roboto: {
    "400": "https://cdn.jsdelivr.net/fontsource/fonts/roboto@5.3.0/latin-400-normal.woff",
    "500": "https://cdn.jsdelivr.net/fontsource/fonts/roboto@5.3.0/latin-500-normal.woff",
    "600": "https://cdn.jsdelivr.net/fontsource/fonts/roboto@5.3.0/latin-600-normal.woff",
    "700": "https://cdn.jsdelivr.net/fontsource/fonts/roboto@5.3.0/latin-700-normal.woff"
  }
};

async function loadOutlineFont(family, weight) {
  const url = outlineFontUrls[family]?.[weight] || outlineFontUrls[family]?.["400"];
  if (!url || typeof opentype === "undefined") return null;

  const key = `${family}:${weight}`;
  if (loadedOutlineFonts.has(key)) return loadedOutlineFonts.get(key);

  const promise = new Promise((resolve, reject) => {
    opentype.load(url, (error, font) => error ? reject(error) : resolve(font));
  });

  loadedOutlineFonts.set(key, promise);

  try {
    return await promise;
  } catch (error) {
    loadedOutlineFonts.delete(key);
    throw error;
  }
}

function outlinedLinePathData(font, text, x, y, fontSize, letterSpacing) {
  const glyphs = font.stringToGlyphs(text || " ");
  const scale = fontSize / font.unitsPerEm;
  let cursorX = x;
  let d = "";

  glyphs.forEach((glyph, index) => {
    d += glyph.getPath(cursorX, y, fontSize).toPathData(3);
    cursorX += (glyph.advanceWidth || font.unitsPerEm) * scale;

    if (index < glyphs.length - 1) {
      const next = glyphs[index + 1];
      cursorX += font.getKerningValue(glyph, next) * scale;
      cursorX += letterSpacing;
    }
  });

  return { d, width: cursorX - x };
}

async function convertSelectedTextToOutlines() {
  if (selectedItems.length !== 1 || !isTextElement(selected)) return;

  const source = selected;
  const family = source.dataset.fontFamily || "Inter";
  const weight = source.dataset.fontWeight || "400";

  const isBuiltInOutlineFont =
    Boolean(outlineFontUrls[family]);

  const isImportedGoogleFont =
    customGoogleFonts.has(family);

  if (
    !isBuiltInOutlineFont &&
    !isImportedGoogleFont
  ) {
    toolStatus.textContent =
      "Choose Inter, Roboto, or import a Google Font before outlining.";
    return;
  }

  toolStatus.textContent =
    "Converting text to outlines…";

  try {
    const font =
      isBuiltInOutlineFont
        ? await loadOutlineFont(
            family,
            weight
          )
        : await loadGoogleFontOutlineFont(
            family,
            weight
          );

    if (!font) {
      throw new Error(
        "Font could not be loaded."
      );
    }

    const fontSize = Number(source.dataset.fontSize || 32);
    const letterSpacing = Number(source.dataset.letterSpacing || 0);
    const align = source.dataset.textAlign || "left";
    const lines = [...source.querySelectorAll(":scope > tspan")];

    const group = createBaseElement("g");
    group.dataset.group = "true";
    group.dataset.name = `${source.dataset.name || "Text"} Outlines`;
    group.dataset.scaleX = source.dataset.scaleX || "1";
    group.dataset.scaleY = source.dataset.scaleY || "1";
    group.dataset.tx = source.dataset.tx || "0";
    group.dataset.ty = source.dataset.ty || "0";
    group.dataset.rotation = source.dataset.rotation || "0";
    group.removeAttribute("fill");
    group.removeAttribute("stroke");

    lines.forEach(tspan => {
      const lineText = tspan.textContent === " " ? "" : tspan.textContent;
      const baseX = Number(tspan.getAttribute("x") || 0);
      const y = Number(tspan.getAttribute("y") || 0);

      const measured = outlinedLinePathData(font, lineText, 0, y, fontSize, letterSpacing);
      let x = baseX;
      if (align === "center") x -= measured.width / 2;
      if (align === "right") x -= measured.width;

      const outlined = outlinedLinePathData(font, lineText, x, y, fontSize, letterSpacing);
      if (!outlined.d) return;

      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", outlined.d);
      path.setAttribute("fill", source.getAttribute("fill") || "#000");
      path.setAttribute("fill-opacity", source.getAttribute("fill-opacity") || "1");

      const sourceStroke = source.getAttribute("stroke");
      if (sourceStroke && sourceStroke !== "none") {
        path.setAttribute("stroke", sourceStroke);
        path.setAttribute("stroke-width", source.getAttribute("stroke-width") || "1");
        path.setAttribute("stroke-opacity", source.getAttribute("stroke-opacity") || "1");
      } else {
        path.setAttribute("stroke", "none");
      }

      group.appendChild(path);
    });

    source.replaceWith(group);
    applyObjectTransform(group);
    setSelection([group], group);
    renderLayers();
    recordHistory();
    toolStatus.textContent = "Text converted to outlines";
  } catch (error) {
    console.error(error);

    if (customGoogleFonts.has(family)) {
      googleFontOutlineSupport.set(
        family,
        false
      );
      updateTextPropertiesPanel();
    }

    toolStatus.textContent =
      customGoogleFonts.has(family)
        ? "Could not resolve this Google Font's vector glyph data."
        : "Could not load the selected font for outline conversion.";
  }
}

convertTextToOutlinesButton.addEventListener("click", convertSelectedTextToOutlines);


function clampPolygonSides(value) {
  return Math.max(
    3,
    Math.min(
      64,
      Math.round(
        Number(value) || 5
      )
    )
  );
}

function polygonPreviewPoints(sides) {
  return regularPolygonPoints(
    50,
    50,
    37,
    37,
    clampPolygonSides(sides),
    -90
  );
}

function updatePolygonSidesPreview() {
  const sides =
    clampPolygonSides(
      polygonSidesInput.value
    );

  polygonSidesInput.value =
    String(sides);

  polygonSidesPreviewShape.setAttribute(
    "points",
    polygonPreviewPoints(sides)
  );
}

function openPolygonSidesModal(
  center
) {
  pendingNgonCenter = {
    x: center.x,
    y: center.y
  };

  polygonSidesInput.value =
    String(currentNgonSides);

  updatePolygonSidesPreview();

  polygonSidesModal.hidden =
    false;

  selectionQuickMenu.hidden =
    true;

  requestAnimationFrame(() => {
    polygonSidesInput.focus();
    polygonSidesInput.select();
  });
}

function cancelPolygonSidesSetup() {
  polygonSidesModal.hidden =
    true;

  pendingNgonCenter = null;
  startPoint = null;
  clearSnapGuides();

  toolStatus.textContent =
    "Polygon (N-gon) Tool";
}

function confirmPolygonSidesSetup() {
  if (!pendingNgonCenter) {
    cancelPolygonSidesSetup();
    return;
  }

  currentNgonSides =
    clampPolygonSides(
      polygonSidesInput.value
    );

  polygonSidesModal.hidden =
    true;

  deselect();

  startPoint = {
    ...pendingNgonCenter
  };

  pendingNgonCenter = null;

  pendingShape =
    createShape(startPoint);

  selected = pendingShape;
  selectedItems = [pendingShape];

  updatePropertyControls();

  updatePendingShape(
    startPoint,
    true,
    true
  );

  renderLayers();

  toolStatus.textContent =
    `Polygon Tool — ${currentNgonSides} vertices; click to set radius`;
}

polygonSidesInput.addEventListener(
  "input",
  updatePolygonSidesPreview
);

polygonSidesDecrease.addEventListener(
  "click",
  () => {
    polygonSidesInput.value =
      String(
        clampPolygonSides(
          Number(
            polygonSidesInput.value
          ) - 1
        )
      );

    updatePolygonSidesPreview();
  }
);

polygonSidesIncrease.addEventListener(
  "click",
  () => {
    polygonSidesInput.value =
      String(
        clampPolygonSides(
          Number(
            polygonSidesInput.value
          ) + 1
        )
      );

    updatePolygonSidesPreview();
  }
);

[
  closePolygonSidesModalButton,
  cancelPolygonSidesButton
].forEach(button => {
  button.addEventListener(
    "click",
    cancelPolygonSidesSetup
  );
});

confirmPolygonSidesButton.addEventListener(
  "click",
  confirmPolygonSidesSetup
);

polygonSidesModal.addEventListener(
  "keydown",
  event => {
    event.stopPropagation();

    if (event.key === "Escape") {
      event.preventDefault();
      cancelPolygonSidesSetup();
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      confirmPolygonSidesSetup();
    }
  }
);

function createShape(position) {
  let element;

  if (activeTool === "rect") {
    element = createBaseElement("rect");
    element.setAttribute("x", position.x);
    element.setAttribute("y", position.y);
    element.setAttribute("width", 0);
    element.setAttribute("height", 0);
    element.setAttribute("fill", fill.value);
  }


  if (["triangle", "pentagon", "hexagon", "star", "polygon"].includes(activeTool)) {
    element = createBaseElement("polygon");

    if (activeTool === "polygon") {
      element.dataset.shapeType = "ngon";
      element.dataset.sides = String(currentNgonSides);
      element.dataset.name = `${currentNgonSides}-gon ${objectCounter}`;
    } else {
      element.dataset.shapeType = activeTool;
      element.dataset.name = `${capitalize(activeTool)} ${objectCounter}`;
    }

    element.dataset.closed = "true";
    element.dataset.shape = "true";
    element.setAttribute("points", "");
    element.setAttribute("fill", fill.value);
  }

  if (activeTool === "ellipse") {
    element = createBaseElement("ellipse");
    element.setAttribute("cx", position.x);
    element.setAttribute("cy", position.y);
    element.setAttribute("rx", 0);
    element.setAttribute("ry", 0);
    element.setAttribute("fill", fill.value);
  }

  if (activeTool === "line") {
    element = createBaseElement("line");
    element.setAttribute("x1", position.x);
    element.setAttribute("y1", position.y);
    element.setAttribute("x2", position.x);
    element.setAttribute("y2", position.y);
    element.setAttribute("fill", "none");
  }

  if (!element) return null;
  art.appendChild(element);
  renderLayers();
  return element;
}



function lineIntersection2(
  a1,
  a2,
  b1,
  b2
) {
  const dax =
    a2.x - a1.x;
  const day =
    a2.y - a1.y;
  const dbx =
    b2.x - b1.x;
  const dby =
    b2.y - b1.y;

  const denominator =
    dax * dby -
    day * dbx;

  if (
    Math.abs(
      denominator
    ) < 1e-9
  ) {
    return null;
  }

  const dx =
    b1.x - a1.x;

  const dy =
    b1.y - a1.y;

  const t =
    (
      dx * dby -
      dy * dbx
    ) /
    denominator;

  return {
    x:
      a1.x +
      dax * t,
    y:
      a1.y +
      day * t
  };
}

function pointToward(
  point,
  target,
  amount
) {
  return {
    x:
      point.x +
      (
        target.x -
        point.x
      ) * amount,
    y:
      point.y +
      (
        target.y -
        point.y
      ) * amount
  };
}

function perspective2HorizontalQuad(
  start,
  end
) {
  const leftVP =
    perspective2State.leftVP;

  const rightVP =
    perspective2State.rightVP;

  /*
   * The drag has two independent dimensions:
   * horizontal movement controls one VP direction,
   * vertical movement controls the other. Both edge families therefore
   * converge correctly to the two vanishing points.
   */
  const leftAmount =
    Math.max(
      0.03,
      Math.min(
        0.82,
        Math.abs(
          end.x -
          start.x
        ) /
        Math.max(
          canvasWidth * 0.58,
          1
        )
      )
    );

  const rightAmount =
    Math.max(
      0.03,
      Math.min(
        0.82,
        Math.abs(
          end.y -
          start.y
        ) /
        Math.max(
          canvasHeight * 0.52,
          1
        )
      )
    );

  const corner =
    start;

  const leftCorner =
    pointToward(
      corner,
      leftVP,
      leftAmount
    );

  const rightCorner =
    pointToward(
      corner,
      rightVP,
      rightAmount
    );

  const farCorner =
    lineIntersection2(
      leftCorner,
      rightVP,
      rightCorner,
      leftVP
    ) || {
      x:
        (
          leftCorner.x +
          rightCorner.x
        ) / 2,
      y:
        (
          leftCorner.y +
          rightCorner.y
        ) / 2
    };

  return [
    corner,
    rightCorner,
    farCorner,
    leftCorner
  ];
}

function perspective2ProjectedQuad(
  start,
  end,
  side =
    perspective2State.activeSide
) {
  if (
    side === "horizontal"
  ) {
    return perspective2HorizontalQuad(
      start,
      end
    );
  }

  const vp =
    side === "left"
      ? perspective2State.leftVP
      : perspective2State.rightVP;

  const nearX =
    start.x;

  const farX =
    end.x;

  const topNearY =
    Math.min(
      start.y,
      end.y
    );

  const bottomNearY =
    Math.max(
      start.y,
      end.y
    );

  return [
    {
      x: nearX,
      y: topNearY
    },
    {
      x: farX,
      y:
        lineYAtX(
          {
            x: nearX,
            y: topNearY
          },
          vp,
          farX
        )
    },
    {
      x: farX,
      y:
        lineYAtX(
          {
            x: nearX,
            y: bottomNearY
          },
          vp,
          farX
        )
    },
    {
      x: nearX,
      y: bottomNearY
    }
  ];
}


function perspective2ShapeSourceData(
  element
) {
  if (
    !element?.dataset?.perspective2Source
  ) {
    return null;
  }

  try {
    return JSON.parse(
      element.dataset.perspective2Source
    );
  } catch {
    return null;
  }
}

function setPerspective2ShapeSourceData(
  element,
  data
) {
  if (!element) return;

  element.dataset.perspective2Source =
    JSON.stringify(
      data
    );
}

function perspective2ProjectedPathFromSource(
  element,
  source =
    perspective2ShapeSourceData(
      element
    )
) {
  if (
    !element ||
    !source
  ) {
    return false;
  }

  const start = {
    x:
      Number(
        source.startX
      ),
    y:
      Number(
        source.startY
      )
  };

  const end = {
    x:
      Number(
        source.endX
      ),
    y:
      Number(
        source.endY
      )
  };

  if (
    !Number.isFinite(start.x) ||
    !Number.isFinite(start.y) ||
    !Number.isFinite(end.x) ||
    !Number.isFinite(end.y)
  ) {
    return false;
  }

  const side =
    ["left", "right", "horizontal"].includes(
      source.side
    )
      ? source.side
      : "right";

  const points =
    perspective2ProjectedQuad(
      start,
      end,
      side
    );

  element._anchors =
    points.map(
      point => ({
        x: point.x,
        y: point.y,
        inX: point.x,
        inY: point.y,
        outX: point.x,
        outY: point.y,
        handleMode: "corner"
      })
    );

  element.dataset.closed =
    "true";

  element.dataset.perspective2 =
    "true";

  element.dataset.perspectiveSide =
    side;

  element.dataset.pathCornerRadii =
    JSON.stringify(
      Array(
        points.length
      ).fill(0)
    );

  updatePathD(
    element
  );

  return true;
}

function updatePendingPerspectivePreview(
  position
) {
  if (
    !perspective2State.visible ||
    !pendingShape ||
    !startPoint
  ) {
    return false;
  }

  if (
    pendingShape.tagName === "path" &&
    pendingShape.dataset.perspective2 ===
      "true"
  ) {
    const source = {
      startX:
        startPoint.x,
      startY:
        startPoint.y,
      endX:
        position.x,
      endY:
        position.y,
      side:
        perspective2State.activeSide
    };

    setPerspective2ShapeSourceData(
      pendingShape,
      source
    );

    perspective2ProjectedPathFromSource(
      pendingShape,
      source
    );

    return true;
  }

  if (
    !["rect", "polygon"].includes(
      pendingShape.tagName
    )
  ) {
    return false;
  }

  const replacement =
    createBaseElement(
      "path"
    );

  objectCounter -= 1;

  replacement.dataset.name =
    pendingShape.dataset.name;

  replacement.setAttribute(
    "fill",
    pendingShape.getAttribute(
      "fill"
    ) || fill.value
  );

  replacement.setAttribute(
    "stroke",
    pendingShape.getAttribute(
      "stroke"
    ) || stroke.value
  );

  replacement.setAttribute(
    "stroke-width",
    pendingShape.getAttribute(
      "stroke-width"
    ) ||
      strokeWidth.value
  );

  replacement.setAttribute(
    "fill-opacity",
    pendingShape.getAttribute(
      "fill-opacity"
    ) ?? 1
  );

  replacement.setAttribute(
    "stroke-opacity",
    pendingShape.getAttribute(
      "stroke-opacity"
    ) ?? 1
  );

  pendingShape.replaceWith(
    replacement
  );

  pendingShape =
    replacement;

  selected =
    replacement;

  selectedItems = [
    replacement
  ];

  const source = {
    startX:
      startPoint.x,
    startY:
      startPoint.y,
    endX:
      position.x,
    endY:
      position.y,
    side:
      perspective2State.activeSide
  };

  setPerspective2ShapeSourceData(
    replacement,
    source
  );

  perspective2ProjectedPathFromSource(
    replacement,
    source
  );

  return true;
}

function shiftPerspective2Source(
  element,
  dx,
  dy
) {
  const source =
    perspective2ShapeSourceData(
      element
    );

  if (!source) {
    return false;
  }

  source.startX =
    Number(source.startX) + dx;

  source.startY =
    Number(source.startY) + dy;

  source.endX =
    Number(source.endX) + dx;

  source.endY =
    Number(source.endY) + dy;

  setPerspective2ShapeSourceData(
    element,
    source
  );

  element.dataset.tx = "0";
  element.dataset.ty = "0";

  perspective2ProjectedPathFromSource(
    element,
    source
  );

  return true;
}

function refreshPerspective2LinkedShapes() {
  if (
    !perspective2State.visible
  ) {
    return;
  }

  art
    .querySelectorAll(
      '[data-perspective2="true"][data-perspective2-source]'
    )
    .forEach(
      element => {
        perspective2ProjectedPathFromSource(
          element
        );
      }
    );
}

function convertPendingShapeToPerspectivePath(
  element,
  start,
  end
) {
  if (
    !element ||
    !perspective2State.visible ||
    !["rect", "polygon"].includes(
      element.tagName
    )
  ) {
    return element;
  }

  const points =
    perspective2ProjectedQuad(
      start,
      end
    );

  const path =
    createBaseElement(
      "path"
    );

  objectCounter -= 1;

  path.dataset.name =
    element.dataset.name;

  path.dataset.closed =
    "true";

  path.dataset.shape =
    "true";

  path.dataset.perspective2 =
    "true";

  path.dataset.perspectiveSide =
    perspective2State.activeSide;

  setPerspective2ShapeSourceData(
    path,
    {
      startX: start.x,
      startY: start.y,
      endX: end.x,
      endY: end.y,
      side:
        perspective2State.activeSide
    }
  );

  path.setAttribute(
    "fill",
    element.getAttribute(
      "fill"
    ) || fill.value
  );

  path.setAttribute(
    "stroke",
    element.getAttribute(
      "stroke"
    ) || stroke.value
  );

  path.setAttribute(
    "stroke-width",
    element.getAttribute(
      "stroke-width"
    ) ||
      strokeWidth.value
  );

  path._anchors =
    points.map(
      point => ({
        x: point.x,
        y: point.y,
        inX: point.x,
        inY: point.y,
        outX: point.x,
        outY: point.y,
        handleMode:
          "corner"
      })
    );

  path.dataset.pathCornerRadii =
    JSON.stringify(
      Array(
        points.length
      ).fill(0)
    );

  updatePathD(
    path
  );

  element.replaceWith(
    path
  );

  return path;
}

function updatePendingShape(
  position,
  constrain = shiftDown,
  fromCenter = false
) {
  if (!pendingShape || !startPoint) return;

  if (
    perspective2State.visible &&
    updatePendingPerspectivePreview(
      position
    )
  ) {
    drawSelection();
    return;
  }

  if (pendingShape.tagName === "rect") {
    let dx = position.x - startPoint.x;
    let dy = position.y - startPoint.y;

    if (constrain) {
      const size = Math.max(Math.abs(dx), Math.abs(dy));
      dx = Math.sign(dx || 1) * size;
      dy = Math.sign(dy || 1) * size;
    }

    if (fromCenter) {
      pendingShape.setAttribute("x", startPoint.x - Math.abs(dx));
      pendingShape.setAttribute("y", startPoint.y - Math.abs(dy));
      pendingShape.setAttribute("width", Math.abs(dx) * 2);
      pendingShape.setAttribute("height", Math.abs(dy) * 2);
    } else {
      const endX = startPoint.x + dx;
      const endY = startPoint.y + dy;

      pendingShape.setAttribute("x", Math.min(startPoint.x, endX));
      pendingShape.setAttribute("y", Math.min(startPoint.y, endY));
      pendingShape.setAttribute("width", Math.abs(dx));
      pendingShape.setAttribute("height", Math.abs(dy));
    }
  }

  if (pendingShape.tagName === "ellipse") {
    let dx = position.x - startPoint.x;
    let dy = position.y - startPoint.y;

    if (constrain) {
      const size = Math.max(Math.abs(dx), Math.abs(dy));
      dx = Math.sign(dx || 1) * size;
      dy = Math.sign(dy || 1) * size;
    }

    if (fromCenter) {
      pendingShape.setAttribute("cx", startPoint.x);
      pendingShape.setAttribute("cy", startPoint.y);
      pendingShape.setAttribute("rx", Math.abs(dx));
      pendingShape.setAttribute("ry", Math.abs(dy));
    } else {
      const endX = startPoint.x + dx;
      const endY = startPoint.y + dy;

      pendingShape.setAttribute("cx", (startPoint.x + endX) / 2);
      pendingShape.setAttribute("cy", (startPoint.y + endY) / 2);
      pendingShape.setAttribute("rx", Math.abs(dx) / 2);
      pendingShape.setAttribute("ry", Math.abs(dy) / 2);
    }
  }

  if (pendingShape.tagName === "polygon") {
    const isNgon =
      pendingShape.dataset.shapeType ===
      "ngon";

    if (isNgon) {
      const dx =
        position.x -
        startPoint.x;

      const dy =
        position.y -
        startPoint.y;

      const radius =
        Math.hypot(
          dx,
          dy
        );

      const sides =
        clampPolygonSides(
          pendingShape.dataset.sides
        );

      pendingShape.setAttribute(
        "points",
        regularPolygonPoints(
          startPoint.x,
          startPoint.y,
          radius,
          radius,
          sides,
          -90
        )
      );

      pendingShape.dataset.centerX =
        String(startPoint.x);

      pendingShape.dataset.centerY =
        String(startPoint.y);

      pendingShape.dataset.radius =
        String(radius);
    } else {
      let dx =
        position.x -
        startPoint.x;

      let dy =
        position.y -
        startPoint.y;

      if (constrain) {
        const size =
          Math.max(
            Math.abs(dx),
            Math.abs(dy)
          );

        dx =
          Math.sign(dx || 1) *
          size;

        dy =
          Math.sign(dy || 1) *
          size;
      }

      let x;
      let y;
      let width;
      let height;

      if (fromCenter) {
        x =
          startPoint.x -
          Math.abs(dx);

        y =
          startPoint.y -
          Math.abs(dy);

        width =
          Math.abs(dx) * 2;

        height =
          Math.abs(dy) * 2;
      } else {
        const endX =
          startPoint.x + dx;

        const endY =
          startPoint.y + dy;

        x =
          Math.min(
            startPoint.x,
            endX
          );

        y =
          Math.min(
            startPoint.y,
            endY
          );

        width =
          Math.abs(dx);

        height =
          Math.abs(dy);
      }

      updateStandardPolygon(
        pendingShape,
        x,
        y,
        width,
        height
      );
    }
  }

  if (pendingShape.tagName === "line") {
    if (
      perspective2State.visible
    ) {
      const lineSide =
        perspective2State.activeSide ===
          "horizontal"
          ? (
              Math.abs(
                position.x -
                startPoint.x
              ) >=
              Math.abs(
                position.y -
                startPoint.y
              )
                ? "right"
                : "left"
            )
          : perspective2State.activeSide;

      const vp =
        lineSide === "left"
          ? perspective2State.leftVP
          : perspective2State.rightVP;

      pendingShape.setAttribute(
        "x1",
        startPoint.x
      );

      pendingShape.setAttribute(
        "y1",
        startPoint.y
      );

      pendingShape.setAttribute(
        "x2",
        position.x
      );

      pendingShape.setAttribute(
        "y2",
        lineYAtX(
          startPoint,
          vp,
          position.x
        )
      );

      pendingShape.dataset.perspective2 =
        "true";

      pendingShape.dataset.perspectiveSide =
        lineSide;
    } else if (fromCenter) {
      const dx = position.x - startPoint.x;
      const dy = position.y - startPoint.y;

      pendingShape.setAttribute("x1", startPoint.x - dx);
      pendingShape.setAttribute("y1", startPoint.y - dy);
      pendingShape.setAttribute("x2", startPoint.x + dx);
      pendingShape.setAttribute("y2", startPoint.y + dy);
    } else {
      pendingShape.setAttribute("x2", position.x);
      pendingShape.setAttribute("y2", position.y);
    }
  }

  drawSelection();
}

/* ---------------- PEN / BEZIER ---------------- */


function reverseEditablePathAnchors(path) {
  if (!path || !Array.isArray(path._anchors)) {
    return;
  }

  path._anchors = path._anchors
    .slice()
    .reverse()
    .map(anchor => ({
      ...anchor,
      inX: anchor.outX,
      inY: anchor.outY,
      outX: anchor.inX,
      outY: anchor.inY
    }));

  updatePathD(path);
}

function bakePathTransformIntoAnchors(path) {
  if (!path || !Array.isArray(path._anchors)) {
    return;
  }

  const transformed = path._anchors.map(anchor => {
    const point = canvasPointFromLocal(
      path,
      anchor.x,
      anchor.y
    );

    const inPoint = canvasPointFromLocal(
      path,
      anchor.inX,
      anchor.inY
    );

    const outPoint = canvasPointFromLocal(
      path,
      anchor.outX,
      anchor.outY
    );

    return {
      ...anchor,
      x: point.x,
      y: point.y,
      inX: inPoint.x,
      inY: inPoint.y,
      outX: outPoint.x,
      outY: outPoint.y
    };
  });

  path.dataset.tx = "0";
  path.dataset.ty = "0";
  path.dataset.rotation = "0";
  path.dataset.scaleX = "1";
  path.dataset.scaleY = "1";
  path.removeAttribute("transform");

  path._anchors = transformed;
  updatePathD(path);
}

function selectedOpenPathForPenContinuation() {
  if (
    selectedItems.length !== 1 ||
    !selected ||
    selected.tagName !== "path" ||
    selected.dataset.closed === "true"
  ) {
    return null;
  }

  normalizePathForEditing(selected);

  if (
    !Array.isArray(selected._anchors) ||
    selected._anchors.length < 2
  ) {
    return null;
  }

  return selected;
}


function selectedEditablePathForPenInsertion() {
  if (
    selectedItems.length !== 1 ||
    !selected ||
    selected.tagName !== "path"
  ) {
    return null;
  }

  normalizePathForEditing(
    selected
  );

  if (
    !Array.isArray(
      selected._anchors
    ) ||
    selected._anchors.length < 2
  ) {
    return null;
  }

  return selected;
}

function cubicPointLocalAt(a, b, t) {
  const mt = 1 - t;

  return {
    x:
      mt * mt * mt * a.x +
      3 * mt * mt * t *
        a.outX +
      3 * mt * t * t *
        b.inX +
      t * t * t * b.x,
    y:
      mt * mt * mt * a.y +
      3 * mt * mt * t *
        a.outY +
      3 * mt * t * t *
        b.inY +
      t * t * t * b.y
  };
}

function nearestPointOnEditablePath(
  path,
  canvasPoint
) {
  if (
    !path?._anchors?.length
  ) {
    return null;
  }

  const anchors =
    path._anchors;

  const segmentCount =
    path.dataset.closed === "true"
      ? anchors.length
      : anchors.length - 1;

  let best = null;

  for (
    let segmentIndex = 0;
    segmentIndex < segmentCount;
    segmentIndex += 1
  ) {
    const nextIndex =
      (segmentIndex + 1) %
      anchors.length;

    const a =
      anchors[
        segmentIndex
      ];

    const b =
      anchors[
        nextIndex
      ];

    /*
     * Dense coarse sampling gives a stable initial estimate, then a few
     * local refinements converge on the nearest point without depending on
     * SVG browser hit-testing.
     */
    const samples = 28;
    let segmentBest = null;

    for (
      let sampleIndex = 0;
      sampleIndex <= samples;
      sampleIndex += 1
    ) {
      const t =
        sampleIndex /
        samples;

      const local =
        cubicPointLocalAt(
          a,
          b,
          t
        );

      const point =
        canvasPointFromLocal(
          path,
          local.x,
          local.y
        );

      const distance =
        Math.hypot(
          canvasPoint.x -
            point.x,
          canvasPoint.y -
            point.y
        );

      if (
        !segmentBest ||
        distance <
          segmentBest.distance
      ) {
        segmentBest = {
          segmentIndex,
          nextIndex,
          t,
          local,
          point,
          distance
        };
      }
    }

    let centerT =
      segmentBest.t;

    let radius =
      1 / samples;

    for (
      let pass = 0;
      pass < 5;
      pass += 1
    ) {
      const candidates = [
        Math.max(
          0,
          centerT - radius
        ),
        centerT,
        Math.min(
          1,
          centerT + radius
        )
      ];

      candidates.forEach(t => {
        const local =
          cubicPointLocalAt(
            a,
            b,
            t
          );

        const point =
          canvasPointFromLocal(
            path,
            local.x,
            local.y
          );

        const distance =
          Math.hypot(
            canvasPoint.x -
              point.x,
            canvasPoint.y -
              point.y
          );

        if (
          distance <
          segmentBest.distance
        ) {
          segmentBest = {
            segmentIndex,
            nextIndex,
            t,
            local,
            point,
            distance
          };

          centerT = t;
        }
      });

      radius /= 2;
    }

    if (
      !best ||
      segmentBest.distance <
        best.distance
    ) {
      best =
        segmentBest;
    }
  }

  return best;
}

function penSegmentInsertionThreshold() {
  return 12 /
    Math.max(
      zoom,
      0.3
    );
}

function clearPenSegmentInsertionPreview() {
  document
    .querySelector(
      "#penSegmentInsertionPreview"
    )
    ?.remove();
}

function drawPenSegmentInsertionPreview(
  candidate
) {
  clearPenSegmentInsertionPreview();

  if (!candidate) return;

  const marker =
    svgEl(
      "circle",
      {
        id:
          "penSegmentInsertionPreview",
        cx:
          candidate.point.x,
        cy:
          candidate.point.y,
        r: 5.5,
        fill:
          "rgba(124, 58, 237, 0.18)",
        stroke:
          "#7c3aed",
        "stroke-width":
          1.4,
        "pointer-events":
          "none"
      }
    );

  selectionOverlay.appendChild(
    marker
  );
}

function penIntermediateAnchorCandidate(
  point
) {
  const path =
    selectedEditablePathForPenInsertion();

  if (!path) return null;

  const candidate =
    nearestPointOnEditablePath(
      path,
      point
    );

  if (
    !candidate ||
    candidate.distance >
      penSegmentInsertionThreshold()
  ) {
    return null;
  }

  /*
   * Endpoints are reserved for continuation behavior. This avoids the Pen
   * ambiguously inserting an almost-duplicate anchor near an open end.
   */
  if (
    path.dataset.closed !== "true" &&
    (
      (
        candidate.segmentIndex === 0 &&
        candidate.t < 0.08
      ) ||
      (
        candidate.nextIndex ===
          path._anchors.length - 1 &&
        candidate.t > 0.92
      )
    )
  ) {
    return null;
  }

  return {
    path,
    ...candidate
  };
}

function insertPenAnchorOnExistingPath(
  candidate
) {
  if (
    !candidate?.path
  ) {
    return false;
  }

  const path =
    candidate.path;

  bakePathTransformIntoAnchors(
    path
  );

  /*
   * Recompute after baking because the path's local coordinate space has
   * changed to canvas coordinates.
   */
  const bakedCandidate =
    nearestPointOnEditablePath(
      path,
      candidate.point
    );

  if (!bakedCandidate) {
    return false;
  }

  const anchors =
    path._anchors;

  const a =
    anchors[
      bakedCandidate.segmentIndex
    ];

  const b =
    anchors[
      bakedCandidate.nextIndex
    ];

  const split =
    splitCubicAnchorsAtT(
      a,
      b,
      bakedCandidate.t
    );

  a.outX =
    split.previousOut.x;
  a.outY =
    split.previousOut.y;

  b.inX =
    split.nextIn.x;
  b.inY =
    split.nextIn.y;

  const insertionIndex =
    bakedCandidate.nextIndex === 0
      ? anchors.length
      : bakedCandidate.nextIndex;

  anchors.splice(
    insertionIndex,
    0,
    split.anchor
  );

  if (
    path.dataset
      .pathCornerRadii
  ) {
    const radii =
      pathCornerRadii(
        path,
        anchors.length - 1
      );

    radii.splice(
      insertionIndex,
      0,
      0
    );

    path.dataset
      .pathCornerRadii =
        JSON.stringify(
          radii
        );
  }

  selectedAnchorIndex =
    insertionIndex;

  updatePathD(path);

  /*
   * Hand off directly to Vertex Selection after inserting the point.
   * setTool() redraws the selected path in direct-selection mode, so the
   * new anchor remains highlighted and its Bézier handles are immediately
   * available for editing.
   */
  setSelection(
    [path],
    path
  );

  clearPenSegmentInsertionPreview();
  clearPenContinuationPreview();

  setTool("vertex");

  /*
   * setTool() redraws selection, but preserve the exact newly-created anchor
   * explicitly in case any selection-side UI refresh touched anchor state.
   */
  selectedAnchorIndex =
    insertionIndex;

  drawSelection();
  renderLayers();
  updatePathEditingControls();

  recordHistory({
    label:
      "Anchor Point Added",
    detail:
      "Pen inserted anchor on existing path"
  });

  toolStatus.textContent =
    "Vertex Selection Tool — new anchor selected";

  return true;
}

function penContinuationEndpointInfo(path, point) {
  if (!path?._anchors?.length) {
    return null;
  }

  const first = path._anchors[0];
  const last = path._anchors[path._anchors.length - 1];

  const firstPoint = canvasPointFromLocal(
    path,
    first.x,
    first.y
  );

  const lastPoint = canvasPointFromLocal(
    path,
    last.x,
    last.y
  );

  const firstDistance = Math.hypot(
    point.x - firstPoint.x,
    point.y - firstPoint.y
  );

  const lastDistance = Math.hypot(
    point.x - lastPoint.x,
    point.y - lastPoint.y
  );

  return firstDistance <= lastDistance
    ? {
        side: "start",
        anchor: first,
        point: firstPoint,
        distance: firstDistance
      }
    : {
        side: "end",
        anchor: last,
        point: lastPoint,
        distance: lastDistance
      };
}

function penContinuationThreshold() {
  return 22 / Math.max(zoom, 0.3);
}

function clearPenContinuationPreview() {
  penContinuationCandidate = null;

  document
    .querySelector("#penContinuationEndpoint")
    ?.remove();

  document
    .querySelector("#penContinuationPreview")
    ?.remove();

  clearPenSegmentInsertionPreview();
}

function drawPenContinuationPreview(path, endpoint, pointer) {
  clearPenContinuationPreview();

  const snapped = snapPoint(
    pointer,
    [path]
  );

  drawSnapGuides();

  const endpointMarker = svgEl("circle", {
    id: "penContinuationEndpoint",
    cx: endpoint.point.x,
    cy: endpoint.point.y,
    r: 7,
    fill: "rgba(124, 58, 237, 0.16)",
    stroke: "#7c3aed",
    "stroke-width": 1.4,
    "pointer-events": "none"
  });

  selectionOverlay.appendChild(endpointMarker);

  const controlPoint =
    endpoint.side === "end"
      ? canvasPointFromLocal(
          path,
          endpoint.anchor.outX,
          endpoint.anchor.outY
        )
      : canvasPointFromLocal(
          path,
          endpoint.anchor.inX,
          endpoint.anchor.inY
        );

  const preview = svgEl("path", {
    id: "penContinuationPreview",
    fill: "none",
    stroke: "#7c3aed",
    "stroke-width": 1,
    "stroke-dasharray": "4 4",
    "pointer-events": "none"
  });

  preview.setAttribute(
    "d",
    `M ${endpoint.point.x} ${endpoint.point.y} C ${controlPoint.x} ${controlPoint.y}, ${snapped.x} ${snapped.y}, ${snapped.x} ${snapped.y}`
  );

  selectionOverlay.appendChild(preview);

  penContinuationCandidate = {
    path,
    side: endpoint.side
  };
}

function updatePenContinuationHover(point) {
  if (
    activeTool !== "pen" ||
    activePath ||
    penPointerDown
  ) {
    clearPenContinuationPreview();
    return;
  }

  const openPath =
    selectedOpenPathForPenContinuation();

  if (openPath) {
    const endpoint =
      penContinuationEndpointInfo(
        openPath,
        point
      );

    if (
      endpoint &&
      endpoint.distance <=
        penContinuationThreshold()
    ) {
      clearPenSegmentInsertionPreview();

      drawPenContinuationPreview(
        openPath,
        endpoint,
        point
      );

      return;
    }
  }

  clearPenContinuationPreview();

  const insertionCandidate =
    penIntermediateAnchorCandidate(
      point
    );

  if (insertionCandidate) {
    drawPenSegmentInsertionPreview(
      insertionCandidate
    );

    toolStatus.textContent =
      "Click to add anchor point";
  }
}

function beginContinuingSelectedOpenPath(point) {
  const path = selectedOpenPathForPenContinuation();

  if (!path) {
    return false;
  }

  const endpoint = penContinuationEndpointInfo(
    path,
    point
  );

  if (
    !endpoint ||
    endpoint.distance > penContinuationThreshold()
  ) {
    return false;
  }

  clearPenContinuationPreview();

  /*
   * Once an existing path becomes active for Pen construction, bake its
   * transform into anchor coordinates so all subsequently-created anchors
   * stay in the same coordinate space.
   */
  bakePathTransformIntoAnchors(path);

  if (endpoint.side === "start") {
    reverseEditablePathAnchors(path);
  }

  activePath = path;
  activePath.dataset.continuingExistingPath = "true";
  pathAnchors = activePath._anchors;

  activePath.dataset.path = "true";
  activePath.dataset.editorPath = "true";
  activePath.dataset.closed = "false";
  activePath.removeAttribute("data-shape");
  activePath.setAttribute("fill", "none");

  selectedAnchorIndex = pathAnchors.length - 1;

  setSelection(
    [activePath],
    activePath
  );

  /*
   * The endpoint click activates continuation only. It does not create a
   * duplicate anchor. Releasing the pointer then returns to the normal Pen
   * preview state for the next segment.
   */
  penPointerDown = true;
  penDownPoint = {
    x: pathAnchors[pathAnchors.length - 1].x,
    y: pathAnchors[pathAnchors.length - 1].y
  };
  penPendingAnchor = null;

  drawSelection();

  toolStatus.textContent =
    endpoint.side === "start"
      ? "Continuing path from start"
      : "Continuing path from end";

  return true;
}

function startPath(point) {
  activePath = createBaseElement("path");
  activePath.dataset.name = `Path ${objectCounter}`;
  activePath.dataset.path = "true";
  activePath.dataset.editorPath = "true";
  activePath.setAttribute("fill", "none");
  activePath.setAttribute("fill-opacity", Number(fillOpacity.value) / 100);
  activePath.setAttribute("stroke", stroke.value);
  activePath.setAttribute("stroke-width", strokeWidth.value);
  activePath.setAttribute("stroke-opacity", Number(strokeOpacity.value) / 100);
  applyAdvancedStroke(activePath);
  art.appendChild(activePath);

  pathAnchors = [{
    x: point.x,
    y: point.y,
    inX: point.x,
    inY: point.y,
    outX: point.x,
    outY: point.y
  }];

  activePath._anchors = pathAnchors;
  updatePathD(activePath);
  selectElement(activePath);
  renderLayers();
}

function addPathAnchor(point) {
  const anchor = {
    x: point.x,
    y: point.y,
    inX: point.x,
    inY: point.y,
    outX: point.x,
    outY: point.y
  };
  pathAnchors.push(anchor);
  activePath._anchors = pathAnchors;
  updatePathD(activePath);
  return anchor;
}


function anchorHandleCollapsed(
  anchor,
  side
) {
  if (!anchor) return true;

  const x =
    side === "in"
      ? Number(anchor.inX)
      : Number(anchor.outX);

  const y =
    side === "in"
      ? Number(anchor.inY)
      : Number(anchor.outY);

  return (
    Math.hypot(
      x - Number(anchor.x),
      y - Number(anchor.y)
    ) <
    0.001
  );
}

function pathCornerRadii(
  path,
  count =
    path?._anchors?.length || 0
) {
  try {
    const values =
      JSON.parse(
        path?.dataset
          ?.pathCornerRadii ||
        "[]"
      );

    if (
      Array.isArray(values) &&
      values.length === count
    ) {
      return values.map(
        value =>
          Math.max(
            0,
            Number(value) || 0
          )
      );
    }
  } catch (error) {
    console.warn(
      "Could not parse path live-corner radii.",
      error
    );
  }

  return Array(count).fill(0);
}

function pathAnchorCornerAngle(
  path,
  index
) {
  const anchors =
    path?._anchors || [];

  const count =
    anchors.length;

  const closed =
    path?.dataset.closed ===
    "true";

  if (
    count < 3 ||
    (!closed &&
      (
        index === 0 ||
        index === count - 1
      ))
  ) {
    return 0;
  }

  const previous =
    anchors[
      (index - 1 + count) %
      count
    ];

  const current =
    anchors[index];

  const next =
    anchors[
      (index + 1) %
      count
    ];

  const ax =
    previous.x -
    current.x;

  const ay =
    previous.y -
    current.y;

  const bx =
    next.x -
    current.x;

  const by =
    next.y -
    current.y;

  const aLength =
    Math.max(
      1e-9,
      Math.hypot(ax, ay)
    );

  const bLength =
    Math.max(
      1e-9,
      Math.hypot(bx, by)
    );

  const dot =
    (
      ax * bx +
      ay * by
    ) /
    (
      aLength *
      bLength
    );

  return (
    Math.acos(
      Math.max(
        -1,
        Math.min(1, dot)
      )
    ) *
    180 /
    Math.PI
  );
}

function isPathLiveCornerEligible(
  path,
  index
) {
  const anchors =
    path?._anchors || [];

  const count =
    anchors.length;

  const closed =
    path?.dataset.closed ===
    "true";

  if (
    count < 3 ||
    !anchors[index] ||
    (
      !closed &&
      (
        index === 0 ||
        index === count - 1
      )
    )
  ) {
    return false;
  }

  const previousIndex =
    (index - 1 + count) %
    count;

  const nextIndex =
    (index + 1) %
    count;

  const previous =
    anchors[previousIndex];

  const current =
    anchors[index];

  const next =
    anchors[nextIndex];

  /*
   * Live corners apply where the two segments meeting the anchor are
   * straight. Curved Bézier joins keep their existing handles untouched.
   */
  const incomingStraight =
    anchorHandleCollapsed(
      previous,
      "out"
    ) &&
    anchorHandleCollapsed(
      current,
      "in"
    );

  const outgoingStraight =
    anchorHandleCollapsed(
      current,
      "out"
    ) &&
    anchorHandleCollapsed(
      next,
      "in"
    );

  if (
    !incomingStraight ||
    !outgoingStraight
  ) {
    return false;
  }

  const angle =
    pathAnchorCornerAngle(
      path,
      index
    );

  return (
    angle >=
      MIN_ROUNDABLE_CORNER_ANGLE &&
    angle <
      179.75
  );
}

function pathLiveCornerMaxRadius(
  path,
  index
) {
  if (
    !isPathLiveCornerEligible(
      path,
      index
    )
  ) {
    return 0;
  }

  const anchors =
    path._anchors;

  const count =
    anchors.length;

  const previous =
    anchors[
      (index - 1 + count) %
      count
    ];

  const current =
    anchors[index];

  const next =
    anchors[
      (index + 1) %
      count
    ];

  const previousLength =
    Math.hypot(
      previous.x - current.x,
      previous.y - current.y
    );

  const nextLength =
    Math.hypot(
      next.x - current.x,
      next.y - current.y
    );

  const angle =
    pathAnchorCornerAngle(
      path,
      index
    ) *
    Math.PI /
    180;

  const tanHalf =
    Math.max(
      1e-6,
      Math.tan(
        angle / 2
      )
    );

  const maxTangentDistance =
    Math.min(
      previousLength,
      nextLength
    ) *
    0.45;

  return Math.max(
    0,
    maxTangentDistance *
      tanHalf
  );
}

function pathLiveCornerData(
  path
) {
  const anchors =
    path?._anchors || [];

  const count =
    anchors.length;

  const radii =
    pathCornerRadii(
      path,
      count
    );

  return anchors.map(
    (
      current,
      index
    ) => {
      const eligible =
        isPathLiveCornerEligible(
          path,
          index
        );

      const radius =
        eligible
          ? Math.min(
              radii[index],
              pathLiveCornerMaxRadius(
                path,
                index
              )
            )
          : 0;

      if (
        !eligible ||
        radius <= 0
      ) {
        return {
          radius: 0,
          incoming: {
            x: current.x,
            y: current.y
          },
          outgoing: {
            x: current.x,
            y: current.y
          }
        };
      }

      const previous =
        anchors[
          (index - 1 + count) %
          count
        ];

      const next =
        anchors[
          (index + 1) %
          count
        ];

      const previousDx =
        previous.x -
        current.x;

      const previousDy =
        previous.y -
        current.y;

      const nextDx =
        next.x -
        current.x;

      const nextDy =
        next.y -
        current.y;

      const previousLength =
        Math.max(
          1e-9,
          Math.hypot(
            previousDx,
            previousDy
          )
        );

      const nextLength =
        Math.max(
          1e-9,
          Math.hypot(
            nextDx,
            nextDy
          )
        );

      const angle =
        pathAnchorCornerAngle(
          path,
          index
        ) *
        Math.PI /
        180;

      const tangentDistance =
        Math.min(
          radius /
            Math.max(
              1e-6,
              Math.tan(
                angle / 2
              )
            ),
          previousLength *
            0.45,
          nextLength *
            0.45
        );

      return {
        radius,
        incoming: {
          x:
            current.x +
            (
              previousDx /
              previousLength
            ) *
            tangentDistance,
          y:
            current.y +
            (
              previousDy /
              previousLength
            ) *
            tangentDistance
        },
        outgoing: {
          x:
            current.x +
            (
              nextDx /
              nextLength
            ) *
            tangentDistance,
          y:
            current.y +
            (
              nextDy /
              nextLength
            ) *
            tangentDistance
        }
      };
    }
  );
}

function pathSegmentIsStraight(
  start,
  end
) {
  return (
    anchorHandleCollapsed(
      start,
      "out"
    ) &&
    anchorHandleCollapsed(
      end,
      "in"
    )
  );
}

function roundedEditablePathD(
  path
) {
  const anchors =
    path?._anchors || [];

  const count =
    anchors.length;

  if (!count) return "";

  const closed =
    path.dataset.closed ===
    "true";

  const cornerData =
    pathLiveCornerData(
      path
    );

  const hasCorners =
    cornerData.some(
      corner =>
        corner.radius > 0
    );

  if (!hasCorners) {
    return null;
  }

  const commands = [];

  const startPoint =
    closed
      ? cornerData[0]
          .outgoing
      : {
          x: anchors[0].x,
          y: anchors[0].y
        };

  commands.push(
    `M ${startPoint.x} ${startPoint.y}`
  );

  const segmentCount =
    closed
      ? count
      : count - 1;

  for (
    let step = 0;
    step < segmentCount;
    step++
  ) {
    const startIndex =
      step;

    const endIndex =
      (step + 1) %
      count;

    const start =
      anchors[startIndex];

    const end =
      anchors[endIndex];

    const endCorner =
      cornerData[endIndex];

    const destination =
      endCorner.radius > 0
        ? endCorner.incoming
        : {
            x: end.x,
            y: end.y
          };

    if (
      pathSegmentIsStraight(
        start,
        end
      )
    ) {
      commands.push(
        `L ${destination.x} ${destination.y}`
      );
    } else {
      commands.push(
        `C ${start.outX} ${start.outY}, ${end.inX} ${end.inY}, ${destination.x} ${destination.y}`
      );
    }

    if (
      endCorner.radius > 0
    ) {
      commands.push(
        `Q ${end.x} ${end.y} ${endCorner.outgoing.x} ${endCorner.outgoing.y}`
      );
    }
  }

  if (closed) {
    commands.push("Z");
  }

  return commands.join(" ");
}

function pathLiveCornerBisectorPoint(
  path,
  index,
  distance
) {
  const anchors =
    path?._anchors || [];

  const count =
    anchors.length;

  const current =
    anchors[index];

  const previous =
    anchors[
      (index - 1 + count) %
      count
    ];

  const next =
    anchors[
      (index + 1) %
      count
    ];

  if (
    !current ||
    !previous ||
    !next
  ) {
    return current || {
      x: 0,
      y: 0
    };
  }

  const previousDx =
    previous.x -
    current.x;

  const previousDy =
    previous.y -
    current.y;

  const nextDx =
    next.x -
    current.x;

  const nextDy =
    next.y -
    current.y;

  const previousLength =
    Math.max(
      1e-9,
      Math.hypot(
        previousDx,
        previousDy
      )
    );

  const nextLength =
    Math.max(
      1e-9,
      Math.hypot(
        nextDx,
        nextDy
      )
    );

  let bx =
    previousDx /
      previousLength +
    nextDx /
      nextLength;

  let by =
    previousDy /
      previousLength +
    nextDy /
      nextLength;

  const bisectorLength =
    Math.max(
      1e-9,
      Math.hypot(
        bx,
        by
      )
    );

  bx /= bisectorLength;
  by /= bisectorLength;

  return {
    x:
      current.x +
      bx * distance,
    y:
      current.y +
      by * distance
  };
}

function drawPathLiveCornerControls() {
  if (
    !selected ||
    selected.tagName !==
      "path" ||
    !Array.isArray(
      selected._anchors
    ) ||
    activeTool !== "vertex"
  ) {
    return;
  }

  const selectedIndices =
    selectedAnchorIndices.size
      ? [...selectedAnchorIndices]
      : (
          selectedAnchorIndex !==
          null
            ? [
                selectedAnchorIndex
              ]
            : []
        );

  if (!selectedIndices.length) {
    return;
  }

  const radii =
    pathCornerRadii(
      selected,
      selected._anchors.length
    );

  const baseInset =
    15 /
    Math.max(
      zoom,
      0.05
    );

  selectedIndices
    .filter(index =>
      isPathLiveCornerEligible(
        selected,
        index
      )
    )
    .forEach(index => {
      const anchor =
        selected._anchors[index];

      const radius =
        Math.min(
          radii[index] || 0,
          pathLiveCornerMaxRadius(
            selected,
            index
          )
        );

      const handleDistance =
        Math.max(
          baseInset,
          radius
        );

      const localHandle =
        pathLiveCornerBisectorPoint(
          selected,
          index,
          handleDistance
        );

      const canvasAnchor =
        canvasPointFromLocal(
          selected,
          anchor.x,
          anchor.y
        );

      const canvasHandle =
        canvasPointFromLocal(
          selected,
          localHandle.x,
          localHandle.y
        );

      selectionOverlay.appendChild(
        svgEl(
          "line",
          {
            x1: canvasAnchor.x,
            y1: canvasAnchor.y,
            x2: canvasHandle.x,
            y2: canvasHandle.y,
            class:
              "corner-radius-line path-live-corner-line"
          }
        )
      );

      selectionOverlay.appendChild(
        svgEl(
          "circle",
          {
            cx: canvasHandle.x,
            cy: canvasHandle.y,
            r: 5,
            class:
              "corner-radius-handle path-live-corner-handle",
            "data-handle":
              "path-corner-radius",
            "data-radius-index":
              index
          }
        )
      );
    });
}


function updatePathD(path) {
  const anchors = path._anchors || [];
  if (!anchors.length) {
    path.setAttribute("d", "");
    return;
  }

  const roundedD =
    roundedEditablePathD(
      path
    );

  if (roundedD) {
    path.setAttribute(
      "d",
      roundedD
    );

    requestAnimationFrame(
      renderFillSeamUnderlayPassive
    );

    if (
      path.dataset.strokeProfile &&
      path.dataset.strokeProfile !==
        "uniform"
    ) {
      refreshStrokeProfile(
        path
      );
    }

    return;
  }

  let d = `M ${anchors[0].x} ${anchors[0].y}`;

  for (let i = 1; i < anchors.length; i++) {
    const prev = anchors[i - 1];
    const curr = anchors[i];
    d += ` C ${prev.outX} ${prev.outY}, ${curr.inX} ${curr.inY}, ${curr.x} ${curr.y}`;
  }

  if (path.dataset.closed === "true" && anchors.length > 1) {
    const last = anchors[anchors.length - 1];
    const first = anchors[0];
    d += ` C ${last.outX} ${last.outY}, ${first.inX} ${first.inY}, ${first.x} ${first.y} Z`;
  }

  path.setAttribute("d", d);

  requestAnimationFrame(
    renderFillSeamUnderlayPassive
  );

  if (
    path.dataset.strokeProfile &&
    path.dataset.strokeProfile !==
      "uniform"
  ) {
    refreshStrokeProfile(
      path
    );
  }
}


function editableSelectedPath() {
  if (
    selectedItems.length !== 1 ||
    !selected ||
    selected.tagName !== "path"
  ) {
    return null;
  }

  normalizePathForEditing(selected);

  if (
    !Array.isArray(selected._anchors) ||
    selected._anchors.length < 2
  ) {
    return null;
  }

  return selected;
}

function selectedEditableAnchor() {
  const path =
    editableSelectedPath();

  if (
    !path ||
    selectedAnchorIndex === null ||
    !path._anchors[selectedAnchorIndex]
  ) {
    return null;
  }

  return {
    path,
    index: selectedAnchorIndex,
    anchor:
      path._anchors[
        selectedAnchorIndex
      ]
  };
}

function cloneAnchor(anchor) {
  return {
    ...anchor,
    x: Number(anchor.x),
    y: Number(anchor.y),
    inX: Number(anchor.inX),
    inY: Number(anchor.inY),
    outX: Number(anchor.outX),
    outY: Number(anchor.outY)
  };
}

function cubicPointAt(a, b, t) {
  const mt = 1 - t;

  return {
    x:
      mt * mt * mt * a.x +
      3 * mt * mt * t * a.outX +
      3 * mt * t * t * b.inX +
      t * t * t * b.x,
    y:
      mt * mt * mt * a.y +
      3 * mt * mt * t * a.outY +
      3 * mt * t * t * b.inY +
      t * t * t * b.y
  };
}

function splitCubicAnchorsAtT(a, b, t) {
  const clampedT =
    Math.max(
      0.0001,
      Math.min(
        0.9999,
        Number(t)
      )
    );

  const p0 = { x: a.x, y: a.y };
  const p1 = { x: a.outX, y: a.outY };
  const p2 = { x: b.inX, y: b.inY };
  const p3 = { x: b.x, y: b.y };

  const lerpPoint = (p, q) => ({
    x:
      p.x +
      (q.x - p.x) *
        clampedT,
    y:
      p.y +
      (q.y - p.y) *
        clampedT
  });

  const q0 =
    lerpPoint(p0, p1);

  const q1 =
    lerpPoint(p1, p2);

  const q2 =
    lerpPoint(p2, p3);

  const r0 =
    lerpPoint(q0, q1);

  const r1 =
    lerpPoint(q1, q2);

  const s =
    lerpPoint(r0, r1);

  return {
    previousOut: q0,
    nextIn: q2,
    anchor: {
      x: s.x,
      y: s.y,
      inX: r0.x,
      inY: r0.y,
      outX: r1.x,
      outY: r1.y,
      handleMode: "smooth"
    }
  };
}

function splitCubicAnchorsAtHalf(a, b) {
  return splitCubicAnchorsAtT(
    a,
    b,
    0.5
  );
}

function addAnchorPointToSelectedPath() {
  const path =
    editableSelectedPath();

  if (!path) {
    toolStatus.textContent =
      "Select one editable path";
    return;
  }

  const anchors = path._anchors;
  let startIndex =
    selectedAnchorIndex !== null
      ? selectedAnchorIndex
      : 0;

  let endIndex =
    startIndex + 1;

  if (endIndex >= anchors.length) {
    if (
      path.dataset.closed === "true"
    ) {
      endIndex = 0;
    } else {
      startIndex =
        Math.max(
          0,
          anchors.length - 2
        );

      endIndex =
        startIndex + 1;
    }
  }

  const a =
    anchors[startIndex];

  const b =
    anchors[endIndex];

  const split =
    splitCubicAnchorsAtHalf(
      a,
      b
    );

  a.outX =
    split.previousOut.x;
  a.outY =
    split.previousOut.y;

  b.inX =
    split.nextIn.x;
  b.inY =
    split.nextIn.y;

  const insertionIndex =
    endIndex === 0
      ? anchors.length
      : endIndex;

  anchors.splice(
    insertionIndex,
    0,
    split.anchor
  );

  const shiftedConstraints =
    pathGeometryConstraints(path)
      .map(constraint => {
        const next = { ...constraint };

        ["a", "b", "pivot", "c"].forEach(key => {
          if (
            Number.isInteger(next[key]) &&
            next[key] >= insertionIndex
          ) {
            next[key] += 1;
          }
        });

        return next;
      });

  savePathGeometryConstraints(
    path,
    shiftedConstraints
  );

  remapDocumentGeometryConstraintsForAnchorInsert(
    path,
    insertionIndex
  );

  remapSelectedVertexRefsForAnchorInsert(
    path,
    insertionIndex
  );

  selectedAnchorIndex =
    insertionIndex;

  updatePathD(path);
  drawSelection();
  updatePathEditingControls();

  recordHistory({
    label: "Anchor Point Added",
    detail:
      `${anchors.length} anchors`
  });
}

function deleteSelectedAnchorPoint() {
  const selectedAnchor =
    selectedEditableAnchor();

  if (!selectedAnchor) {
    toolStatus.textContent =
      "Select an anchor point";
    return;
  }

  const {
    path,
    index
  } = selectedAnchor;

  const minimum =
    path.dataset.closed === "true"
      ? 3
      : 2;

  if (
    path._anchors.length <= minimum
  ) {
    toolStatus.textContent =
      "Path needs more anchors before one can be deleted";
    return;
  }

  path._anchors.splice(
    index,
    1
  );

  const remappedConstraints =
    pathGeometryConstraints(path)
      .filter(constraint => {
        const indices =
          constraint.type === "distance"
            ? [constraint.a, constraint.b]
            : [constraint.a, constraint.pivot, constraint.c];

        return !indices.includes(index);
      })
      .map(constraint => {
        const next = { ...constraint };

        ["a", "b", "pivot", "c"].forEach(key => {
          if (
            Number.isInteger(next[key]) &&
            next[key] > index
          ) {
            next[key] -= 1;
          }
        });

        return next;
      });

  savePathGeometryConstraints(
    path,
    remappedConstraints
  );

  remapDocumentGeometryConstraintsForAnchorDelete(
    path,
    index
  );

  remapSelectedVertexRefsForAnchorDelete(
    path,
    index
  );

  if (
    path.dataset
      .pathCornerRadii
  ) {
    const oldCount =
      path._anchors.length + 1;

    const radii =
      pathCornerRadii(
        path,
        oldCount
      );

    radii.splice(
      index,
      1
    );

    path.dataset
      .pathCornerRadii =
        JSON.stringify(
          radii
        );
  }

  selectedAnchorIndices.clear();

  selectedAnchorIndex =
    Math.min(
      index,
      path._anchors.length - 1
    );

  updatePathD(path);
  drawSelection();
  updatePathEditingControls();

  recordHistory({
    label: "Anchor Point Deleted",
    detail:
      `${path._anchors.length} anchors remain`
  });
}

function anchorNeighborDirection(
  path,
  index
) {
  const anchors =
    path._anchors;

  const current =
    anchors[index];

  const previous =
    anchors[index - 1] ||
    (
      path.dataset.closed === "true"
        ? anchors[
            anchors.length - 1
          ]
        : null
    );

  const next =
    anchors[index + 1] ||
    (
      path.dataset.closed === "true"
        ? anchors[0]
        : null
    );

  let vx = 1;
  let vy = 0;

  if (previous && next) {
    vx =
      next.x - previous.x;
    vy =
      next.y - previous.y;
  } else if (next) {
    vx =
      next.x - current.x;
    vy =
      next.y - current.y;
  } else if (previous) {
    vx =
      current.x - previous.x;
    vy =
      current.y - previous.y;
  }

  const length =
    Math.hypot(vx, vy) || 1;

  return {
    x: vx / length,
    y: vy / length,
    previous,
    next
  };
}

function smoothSelectedAnchor() {
  const selectedAnchor =
    selectedEditableAnchor();

  if (!selectedAnchor) {
    toolStatus.textContent =
      "Select an anchor point";
    return;
  }

  const {
    path,
    index,
    anchor
  } = selectedAnchor;

  const direction =
    anchorNeighborDirection(
      path,
      index
    );

  const previousLength =
    direction.previous
      ? Math.hypot(
          anchor.x -
            direction.previous.x,
          anchor.y -
            direction.previous.y
        ) / 3
      : 0;

  const nextLength =
    direction.next
      ? Math.hypot(
          direction.next.x -
            anchor.x,
          direction.next.y -
            anchor.y
        ) / 3
      : 0;

  const existingIn =
    Math.hypot(
      anchor.inX - anchor.x,
      anchor.inY - anchor.y
    );

  const existingOut =
    Math.hypot(
      anchor.outX - anchor.x,
      anchor.outY - anchor.y
    );

  const inLength =
    existingIn > .5
      ? existingIn
      : previousLength;

  const outLength =
    existingOut > .5
      ? existingOut
      : nextLength;

  anchor.inX =
    anchor.x -
    direction.x * inLength;

  anchor.inY =
    anchor.y -
    direction.y * inLength;

  anchor.outX =
    anchor.x +
    direction.x * outLength;

  anchor.outY =
    anchor.y +
    direction.y * outLength;

  anchor.handleMode =
    "smooth";

  updatePathD(path);
  drawSelection();

  recordHistory({
    label: "Anchor Converted to Smooth",
    detail: "Handles joined"
  });
}

function cornerSelectedAnchor() {
  const selectedAnchor =
    selectedEditableAnchor();

  if (!selectedAnchor) {
    toolStatus.textContent =
      "Select an anchor point";
    return;
  }

  const {
    path,
    anchor
  } = selectedAnchor;

  anchor.inX = anchor.x;
  anchor.inY = anchor.y;
  anchor.outX = anchor.x;
  anchor.outY = anchor.y;
  anchor.handleMode =
    "corner";

  updatePathD(path);
  drawSelection();

  recordHistory({
    label: "Anchor Converted to Corner",
    detail: "Handles collapsed"
  });
}

function breakSelectedAnchorHandles() {
  const selectedAnchor =
    selectedEditableAnchor();

  if (!selectedAnchor) {
    toolStatus.textContent =
      "Select an anchor point";
    return;
  }

  selectedAnchor.anchor.handleMode =
    "broken";

  drawSelection();

  recordHistory({
    label: "Anchor Handles Broken",
    detail: "Handles can move independently"
  });
}

function joinSelectedAnchorHandles() {
  const selectedAnchor =
    selectedEditableAnchor();

  if (!selectedAnchor) {
    toolStatus.textContent =
      "Select an anchor point";
    return;
  }

  const {
    path,
    index,
    anchor
  } = selectedAnchor;

  const inLength =
    Math.hypot(
      anchor.inX - anchor.x,
      anchor.inY - anchor.y
    );

  const outLength =
    Math.hypot(
      anchor.outX - anchor.x,
      anchor.outY - anchor.y
    );

  let vx =
    anchor.outX - anchor.x;

  let vy =
    anchor.outY - anchor.y;

  if (
    Math.hypot(vx, vy) < 1e-9
  ) {
    const direction =
      anchorNeighborDirection(
        path,
        index
      );

    vx = direction.x;
    vy = direction.y;
  }

  const length =
    Math.hypot(vx, vy) || 1;

  const ux =
    vx / length;

  const uy =
    vy / length;

  anchor.outX =
    anchor.x +
    ux * outLength;

  anchor.outY =
    anchor.y +
    uy * outLength;

  anchor.inX =
    anchor.x -
    ux * inLength;

  anchor.inY =
    anchor.y -
    uy * inLength;

  anchor.handleMode =
    "smooth";

  updatePathD(path);
  drawSelection();

  recordHistory({
    label: "Anchor Handles Joined",
    detail: "Handles constrained to one tangent"
  });
}

function cloneEditablePathShell(
  source,
  label = "Path"
) {
  const path =
    document.createElementNS(
      SVG_NS,
      "path"
    );

  [
    "fill",
    "stroke",
    "stroke-width",
    "fill-opacity",
    "stroke-opacity",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-dasharray",
    "stroke-dashoffset",
    "vector-effect"
  ].forEach(name => {
    const value =
      source.getAttribute(name);

    if (value !== null) {
      path.setAttribute(
        name,
        value
      );
    }
  });

  objectCounter += 1;
  path.dataset.object = "true";
  path.dataset.name =
    `${label} ${objectCounter}`;
  path.dataset.tx = "0";
  path.dataset.ty = "0";
  path.dataset.rotation = "0";
  path.dataset.scaleX = "1";
  path.dataset.scaleY = "1";
  path.dataset.hidden = "false";
  path.dataset.locked = "false";
  path.dataset.editorPath = "true";

  return path;
}

function transformedAnchorIntoPath(
  source,
  target,
  anchor
) {
  const point =
    canvasPointFromLocal(
      source,
      anchor.x,
      anchor.y
    );

  const inPoint =
    canvasPointFromLocal(
      source,
      anchor.inX,
      anchor.inY
    );

  const outPoint =
    canvasPointFromLocal(
      source,
      anchor.outX,
      anchor.outY
    );

  return {
    ...anchor,
    ...localPointFromCanvas(
      target,
      point
    ),
    inX:
      localPointFromCanvas(
        target,
        inPoint
      ).x,
    inY:
      localPointFromCanvas(
        target,
        inPoint
      ).y,
    outX:
      localPointFromCanvas(
        target,
        outPoint
      ).x,
    outY:
      localPointFromCanvas(
        target,
        outPoint
      ).y
  };
}

function pathEndpointCandidates(path) {
  normalizePathForEditing(path);

  if (
    !path._anchors?.length ||
    path.dataset.closed === "true"
  ) {
    return [];
  }

  const last =
    path._anchors.length - 1;

  return [
    {
      index: 0,
      point:
        canvasPointFromLocal(
          path,
          path._anchors[0].x,
          path._anchors[0].y
        )
    },
    {
      index: last,
      point:
        canvasPointFromLocal(
          path,
          path._anchors[last].x,
          path._anchors[last].y
        )
    }
  ];
}

function joinSelectedOpenPaths() {
  const paths =
    selectedItems.filter(
      element => {
        normalizePathForEditing(
          element
        );

        return (
          element.tagName === "path" &&
          element.dataset.closed !== "true" &&
          Array.isArray(
            element._anchors
          ) &&
          element._anchors.length >= 2
        );
      }
    );

  if (paths.length !== 2) {
    toolStatus.textContent =
      "Select exactly two open editable paths";
    return;
  }

  const [a, b] =
    paths;

  const pairs = [];

  pathEndpointCandidates(a)
    .forEach(aEnd => {
      pathEndpointCandidates(b)
        .forEach(bEnd => {
          pairs.push({
            a: aEnd,
            b: bEnd,
            distance:
              Math.hypot(
                aEnd.point.x -
                  bEnd.point.x,
                aEnd.point.y -
                  bEnd.point.y
              )
          });
        });
    });

  pairs.sort(
    (x, y) =>
      x.distance - y.distance
  );

  const best =
    pairs[0];

  let aAnchors =
    a._anchors.map(cloneAnchor);

  let bAnchors =
    b._anchors.map(cloneAnchor);

  if (best.a.index === 0) {
    aAnchors.reverse();

    aAnchors.forEach(anchor => {
      [
        anchor.inX,
        anchor.outX
      ] = [
        anchor.outX,
        anchor.inX
      ];

      [
        anchor.inY,
        anchor.outY
      ] = [
        anchor.outY,
        anchor.inY
      ];
    });
  }

  if (
    best.b.index ===
    b._anchors.length - 1
  ) {
    bAnchors.reverse();

    bAnchors.forEach(anchor => {
      [
        anchor.inX,
        anchor.outX
      ] = [
        anchor.outX,
        anchor.inX
      ];

      [
        anchor.inY,
        anchor.outY
      ] = [
        anchor.outY,
        anchor.inY
      ];
    });
  }

  const joined =
    cloneEditablePathShell(
      a,
      "Joined Path"
    );

  joined._anchors = [
    ...aAnchors.map(anchor =>
      transformedAnchorIntoPath(
        a,
        joined,
        anchor
      )
    ),
    ...bAnchors.map(anchor =>
      transformedAnchorIntoPath(
        b,
        joined,
        anchor
      )
    )
  ];

  joined.dataset.closed =
    "false";

  joined.setAttribute(
    "fill",
    "none"
  );

  updatePathD(joined);

  const order =
    [...art.children];

  const later =
    order.indexOf(a) >
      order.indexOf(b)
      ? a
      : b;

  art.insertBefore(
    joined,
    later.nextSibling
  );

  a.remove();
  b.remove();

  setSelection(
    [joined],
    joined
  );

  selectedAnchorIndex =
    aAnchors.length - 1;

  renderLayers();
  drawSelection();

  recordHistory({
    label: "Open Paths Joined",
    detail:
      `${joined._anchors.length} anchors`
  });
}

function cutSelectedPathAtAnchor() {
  const selectedAnchor =
    selectedEditableAnchor();

  if (!selectedAnchor) {
    toolStatus.textContent =
      "Select an anchor point to cut";
    return;
  }

  const {
    path,
    index
  } = selectedAnchor;

  const anchors =
    path._anchors.map(
      cloneAnchor
    );

  if (
    path.dataset.closed === "true"
  ) {
    const rotated = [
      ...anchors.slice(index),
      ...anchors.slice(0, index + 1)
    ];

    path._anchors =
      rotated;

    path.dataset.closed =
      "false";

    path.removeAttribute(
      "data-shape"
    );

    path.setAttribute(
      "fill",
      "none"
    );

    selectedAnchorIndex = 0;
    updatePathD(path);
    drawSelection();

    recordHistory({
      label: "Closed Path Cut",
      detail: "Path opened at selected anchor"
    });

    return;
  }

  if (
    index === 0 ||
    index === anchors.length - 1
  ) {
    toolStatus.textContent =
      "Choose an interior anchor to split an open path";
    return;
  }

  const firstAnchors =
    anchors.slice(
      0,
      index + 1
    );

  const secondAnchors =
    anchors.slice(index);

  const secondPath =
    path.cloneNode(false);

  objectCounter += 1;
  secondPath.dataset.object =
    "true";

  secondPath.dataset.name =
    `Cut Path ${objectCounter}`;

  secondPath._anchors =
    secondAnchors;

  secondPath.dataset.editorPath =
    "true";

  secondPath.dataset.closed =
    "false";

  secondPath.setAttribute(
    "fill",
    "none"
  );

  path._anchors =
    firstAnchors;

  path.dataset.closed =
    "false";

  path.setAttribute(
    "fill",
    "none"
  );

  updatePathD(path);
  updatePathD(secondPath);

  art.insertBefore(
    secondPath,
    path.nextSibling
  );

  setSelection(
    [path, secondPath],
    secondPath
  );

  selectedAnchorIndex = 0;

  renderLayers();
  drawSelection();

  recordHistory({
    label: "Path Cut with Scissors",
    detail: "Open path split into two paths"
  });
}

function runPathEditCommand(command) {
  const actions = {
    "add-anchor":
      addAnchorPointToSelectedPath,
    "delete-anchor":
      deleteSelectedAnchorPoint,
    "smooth-anchor":
      smoothSelectedAnchor,
    "corner-anchor":
      cornerSelectedAnchor,
    "break-handles":
      breakSelectedAnchorHandles,
    "join-handles":
      joinSelectedAnchorHandles,
    "join-paths":
      joinSelectedOpenPaths,
    "cut-path":
      cutSelectedPathAtAnchor
  };

  actions[command]?.();
  updatePathEditingControls();
}

function updatePathEditingControls() {
  const path =
    editableSelectedPath();

  const hasAnchor =
    Boolean(
      path &&
      selectedAnchorIndex !== null &&
      path._anchors[
        selectedAnchorIndex
      ]
    );

  const openPathCount =
    selectedItems.filter(
      element => {
        normalizePathForEditing(
          element
        );

        return (
          element.tagName === "path" &&
          element.dataset.closed !== "true" &&
          Array.isArray(
            element._anchors
          )
        );
      }
    ).length;

  document
    .querySelectorAll(
      "[data-path-edit]"
    )
    .forEach(button => {
      const command =
        button.dataset.pathEdit;

      if (
        command === "join-paths"
      ) {
        button.disabled =
          openPathCount !== 2;
      } else if (
        command === "add-anchor"
      ) {
        button.disabled =
          !path;
      } else {
        button.disabled =
          !hasAnchor;
      }
    });

  if (!pathEditingHint) return;

  if (
    openPathCount === 2 &&
    selectedItems.length === 2
  ) {
    pathEditingHint.textContent =
      "Two open paths selected — Join Paths is available.";
  } else if (!path) {
    pathEditingHint.textContent =
      "Use the Vertex Selection tool and select an editable path.";
  } else if (!hasAnchor) {
    pathEditingHint.textContent =
      "Click an anchor point to select it.";
  } else {
    const mode =
      path._anchors[
        selectedAnchorIndex
      ].handleMode ||
      "broken";

    pathEditingHint.textContent =
      `Anchor ${selectedAnchorIndex + 1} selected — ${mode} handles.`;
  }
}

document
  .querySelectorAll(
    "[data-path-edit]"
  )
  .forEach(button => {
    button.addEventListener(
      "click",
      () => {
        runPathEditCommand(
          button.dataset.pathEdit
        );
      }
    );
  });

function finishPath() {
  clearPenContinuationPreview();

  if (!activePath) return;

  const shouldRecord = pathAnchors.length >= 2;
  const continuedExisting =
    activePath?.dataset?.continuingExistingPath === "true";

  if (pathAnchors.length < 2) {
    activePath.remove();
    selected = null;
    selectedItems = [];
  } else {
    activePath._anchors = pathAnchors.map(a => ({ ...a }));

    if (activePath.dataset.closed === "true") {
      activePath.dataset.shape = "true";
      activePath.setAttribute("fill", fill.value);
    } else {
      activePath.removeAttribute("data-shape");
      activePath.setAttribute("fill", "none");
    }

    delete activePath.dataset.continuingExistingPath;
    selectElement(activePath);
  }

  activePath = null;
  pathAnchors = [];
  penPointerDown = false;
  penPendingAnchor = null;
  renderLayers();
  drawSelection();

  if (shouldRecord) {
    recordHistory({
      label:
        continuedExisting
          ? "Open Path Continued"
          : "Path Created",
      detail:
        continuedExisting
          ? "New segments appended to existing path"
          : "Pen path completed"
    });
  }
}

function cancelPath() {
  clearPenContinuationPreview();

  if (activePath) activePath.remove();
  activePath = null;
  pathAnchors = [];
  penPointerDown = false;
  penPendingAnchor = null;
  selected = null;
  selectedItems = [];
  drawSelection();
  renderLayers();
}

function closePathIfNearFirst(point) {
  if (!activePath || pathAnchors.length < 2) return false;

  const first = pathAnchors[0];
  const screenThreshold = 14 / Math.max(zoom, 0.3);

  return Math.hypot(
    point.x - first.x,
    point.y - first.y
  ) <= screenThreshold;
}

function closeActivePath() {
  clearPenContinuationPreview();

  if (!activePath || pathAnchors.length < 2) return;

  activePath.dataset.closed = "true";
  activePath.dataset.shape = "true";
  activePath.setAttribute("fill", fill.value);
  activePath._anchors = pathAnchors.map(anchor => ({ ...anchor }));
  updatePathD(activePath);

  const completedPath = activePath;

  activePath = null;
  pathAnchors = [];
  penPointerDown = false;
  penDownPoint = null;
  penPendingAnchor = null;

  setSelection([completedPath], completedPath);
  renderLayers();
  recordHistory();
}

/* ---------------- SELECTION ---------------- */

function isLayerLocked(element) {
  return element?.dataset.locked === "true";
}

function isLayerHidden(element) {
  return element?.dataset.hidden === "true";
}

function isLayerInteractive(element) {
  return Boolean(element) &&
    element.isConnected &&
    !isLayerLocked(element) &&
    !isLayerHidden(element);
}

function applyLayerState(element) {
  if (!element) return;

  if (isLayerHidden(element)) {
    element.style.display = "none";
  } else {
    element.style.removeProperty("display");
  }

  element.style.pointerEvents = isLayerLocked(element) ? "none" : "";
}

function normalizePathForEditing(element) {
  if (!element || element.tagName !== "path" || element._anchors) return;

  /*
   * Paths created by the Pen tool use the editor's canonical cubic format,
   * so they can safely use the lightweight parser.
   *
   * Shape Builder paths receive their anchor data directly from Paper.js.
   * Do NOT reparse arbitrary SVG path syntax here: Paper.js may emit line,
   * shorthand, arc, or other commands which the old parser cannot map to
   * cubic anchors correctly.
   */
  if (
    element.dataset.editorPath === "true" &&
    element.dataset.roundedPolygon !== "true" &&
    element.dataset.roundedRect !== "true"
  ) {
    element._anchors = parseSimpleCubicPath(element.getAttribute("d"));
  }
}

function setSelection(elements, primary = null) {
  const previousSelected = selected;

  if (
    imageCropTarget &&
    !elements.includes(
      imageCropTarget
    )
  ) {
    cancelImageCrop();
  }

  selectionQuickMenuManualPosition = null;
  selectionQuickMenuDrag = null;
  selectionQuickMenu.classList.remove(
    "quick-menu-manual-position"
  );
  selectedItems = [...new Set(elements)].filter(isLayerInteractive);
  selected = primary && selectedItems.includes(primary)
    ? primary
    : (selectedItems[selectedItems.length - 1] || null);

  if (selected !== previousSelected) {
    roundedCornerSelection.clear();
    selectedAnchorIndex = null;
    selectedAnchorIndices.clear();

    if (
      activeTool !==
        "vertex"
    ) {
      clearSelectedVertexRefs();
    }

    vertexMarquee = null;
  }

  selectedItems.forEach(normalizePathForEditing);

  updatePropertyControls();

  drawSelection();
  renderLayers();
  updateAlignDistributeControls();
  syncRadialRepeatPanel();
  syncRepeatGridPanel();
  syncPathRepeatPanel();
  syncThreeDPanel();
  syncArtBrushPanel();
  syncGeometryConstraintsPanel();
}

function selectElement(element, additive = false) {
  if (!element) return;

  if (additive) {
    const exists = selectedItems.includes(element);
    const next = exists
      ? selectedItems.filter(el => el !== element)
      : [...selectedItems, element];

    setSelection(next, exists ? next[next.length - 1] : element);
    return;
  }

  setSelection([element], element);
}

function deselect() {
  if (
    pathRepeatShapeEdit &&
    selected ===
      pathRepeatShapeEdit.proxy
  ) {
    endPathRepeatShapeEdit({
      selectRepeat: false,
      keepPanel: false
    });
  }

  if (
    imageCropTarget
  ) {
    ensureImageCropClip(
      imageCropTarget,
      imageCropOriginal ||
        defaultImageCrop()
    );

    imageCropTarget = null;
    imageCropDraft = null;
    imageCropOriginal = null;
    imageCropDrag = null;
  }

  selectionQuickMenuManualPosition = null;
  selectionQuickMenuDrag = null;
  selectionQuickMenu.classList.remove(
    "quick-menu-manual-position"
  );

  selected = null;
  selectedItems = [];
  selectedAnchorIndex = null;
  selectedAnchorIndices.clear();
  clearSelectedVertexRefs();
  vertexMarquee = null;
  roundedCornerSelection.clear();
  selectionOverlay.innerHTML = "";
  updateTransformPanel();
  renderLayers();
  updateAlignDistributeControls();
  syncRadialRepeatPanel();
  syncRepeatGridPanel();
  syncPathRepeatPanel();
}

function getTranslation(el) {
  return {
    x: Number(el.dataset.tx || 0),
    y: Number(el.dataset.ty || 0)
  };
}

function getRotation(el) {
  return Number(el?.dataset.rotation || 0);
}

function getObjectScale(el) {
  return {
    x: Number(el?.dataset.scaleX || 1),
    y: Number(el?.dataset.scaleY || 1)
  };
}

function normalizeAngle(angle) {
  let value = angle % 360;
  if (value > 180) value -= 360;
  if (value <= -180) value += 360;
  return value;
}

function editableLocalBounds(
  element
) {
  if (
    isRasterImageElement(
      element
    ) &&
    element.dataset.imageCrop
  ) {
    const crop =
      imageCropForElement(
        element
      );

    const bounds =
      imageCropLocalBounds(
        element,
        crop
      );

    return {
      x: bounds.left,
      y: bounds.top,
      width: bounds.width,
      height: bounds.height
    };
  }

  const box =
    element.getBBox();

  return {
    x: box.x,
    y: box.y,
    width: box.width,
    height: box.height
  };
}

function getLocalCenter(element) {
  const box =
    editableLocalBounds(
      element
    );

  return {
    x: box.x + box.width / 2,
    y: box.y + box.height / 2
  };
}

function applyObjectTransform(element) {
  const t = getTranslation(element);
  const angle = getRotation(element);
  const scale = getObjectScale(element);
  const center = getLocalCenter(element);

  element.setAttribute(
    "transform",
    [
      `translate(${t.x} ${t.y})`,
      `rotate(${angle} ${center.x} ${center.y})`,
      `translate(${center.x} ${center.y})`,
      `scale(${scale.x} ${scale.y})`,
      `translate(${-center.x} ${-center.y})`
    ].join(" ")
  );

  if (
    element.dataset.strokeProfile &&
    element.dataset.strokeProfile !==
      "uniform"
  ) {
    refreshStrokeProfile(
      element
    );
  }
}

function rotatePoint(point, center, angleDegrees) {
  const radians = angleDegrees * Math.PI / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const dx = point.x - center.x;
  const dy = point.y - center.y;

  return {
    x: center.x + dx * cos - dy * sin,
    y: center.y + dx * sin + dy * cos
  };
}

function canvasPointFromLocal(element, x, y) {
  const t = getTranslation(element);
  const center = getLocalCenter(element);
  const scale = getObjectScale(element);

  const scaled = {
    x: center.x + (x - center.x) * scale.x,
    y: center.y + (y - center.y) * scale.y
  };

  const rotated = rotatePoint(
    scaled,
    center,
    getRotation(element)
  );

  return {
    x: rotated.x + t.x,
    y: rotated.y + t.y
  };
}

function localPointFromCanvasWithTransform(
  element,
  point,
  transform
) {
  const center = transform.center || getLocalCenter(element);
  const translated = {
    x: point.x - transform.tx,
    y: point.y - transform.ty
  };

  const unrotated = rotatePoint(
    translated,
    center,
    -transform.rotation
  );

  return {
    x: center.x +
      (unrotated.x - center.x) /
      (Math.abs(transform.scaleX) > 1e-9 ? transform.scaleX : 1),
    y: center.y +
      (unrotated.y - center.y) /
      (Math.abs(transform.scaleY) > 1e-9 ? transform.scaleY : 1)
  };
}

function localPointFromCanvas(element, point) {
  const t = getTranslation(element);
  const scale = getObjectScale(element);

  return localPointFromCanvasWithTransform(
    element,
    point,
    {
      tx: t.x,
      ty: t.y,
      rotation: getRotation(element),
      scaleX: scale.x,
      scaleY: scale.y,
      center: getLocalCenter(element)
    }
  );
}

function angleBetween(center, point) {
  return Math.atan2(
    point.y - center.y,
    point.x - center.x
  ) * 180 / Math.PI;
}

function snapRotationAngle(angle) {
  if (!snapSettings.rotation) {
    currentSnapGuides = { x: null, y: null };
    return normalizeAngle(angle);
  }

  const increment = 15;
  const snapped = Math.round(angle / increment) * increment;
  const threshold = 4;

  if (Math.abs(normalizeAngle(angle - snapped)) <= threshold) {
    return normalizeAngle(snapped);
  }

  return normalizeAngle(angle);
}


function isCornerEditableRectangle(element) {
  return Boolean(element) && (
    element.tagName === "rect" ||
    element.dataset.roundedRect === "true"
  );
}

function rectangleFrame(element) {
  if (element.dataset.roundedRect === "true") {
    return {
      x: Number(element.dataset.rectX || 0),
      y: Number(element.dataset.rectY || 0),
      width: Number(element.dataset.rectWidth || 0),
      height: Number(element.dataset.rectHeight || 0)
    };
  }

  return {
    x: Number(element.getAttribute("x") || 0),
    y: Number(element.getAttribute("y") || 0),
    width: Number(element.getAttribute("width") || 0),
    height: Number(element.getAttribute("height") || 0)
  };
}

function rectangleCornerRadii(element) {
  return {
    tl: Number(element.dataset.cornerTl || 0),
    tr: Number(element.dataset.cornerTr || 0),
    br: Number(element.dataset.cornerBr || 0),
    bl: Number(element.dataset.cornerBl || 0)
  };
}

function roundedRectanglePathD(frame, radii) {
  const { x, y, width: w, height: h } = frame;
  const maxRadius = Math.max(0, Math.min(w, h) / 2);
  const r = {
    tl: Math.max(0, Math.min(maxRadius, Number(radii.tl || 0))),
    tr: Math.max(0, Math.min(maxRadius, Number(radii.tr || 0))),
    br: Math.max(0, Math.min(maxRadius, Number(radii.br || 0))),
    bl: Math.max(0, Math.min(maxRadius, Number(radii.bl || 0)))
  };

  return [
    `M ${x + r.tl} ${y}`,
    `L ${x + w - r.tr} ${y}`,
    r.tr ? `Q ${x + w} ${y} ${x + w} ${y + r.tr}` : `L ${x + w} ${y}`,
    `L ${x + w} ${y + h - r.br}`,
    r.br ? `Q ${x + w} ${y + h} ${x + w - r.br} ${y + h}` : `L ${x + w} ${y + h}`,
    `L ${x + r.bl} ${y + h}`,
    r.bl ? `Q ${x} ${y + h} ${x} ${y + h - r.bl}` : `L ${x} ${y + h}`,
    `L ${x} ${y + r.tl}`,
    r.tl ? `Q ${x} ${y} ${x + r.tl} ${y}` : `L ${x} ${y}`,
    "Z"
  ].join(" ");
}

function updateRoundedRectanglePath(element) {
  if (!element || element.dataset.roundedRect !== "true") return;

  const frame = rectangleFrame(element);
  const maxRadius = Math.max(0, Math.min(frame.width, frame.height) / 2);
  const radii = rectangleCornerRadii(element);

  for (const key of ["tl", "tr", "br", "bl"]) {
    radii[key] = Math.max(0, Math.min(maxRadius, radii[key]));
  }

  element.dataset.cornerTl = radii.tl;
  element.dataset.cornerTr = radii.tr;
  element.dataset.cornerBr = radii.br;
  element.dataset.cornerBl = radii.bl;
  element.setAttribute("d", roundedRectanglePathD(frame, radii));
  applyObjectTransform(element);
}

function convertRectToCornerEditablePath(rect) {
  if (!rect || rect.tagName !== "rect") return rect;

  const path = document.createElementNS(SVG_NS, "path");

  [...rect.attributes].forEach(attr => {
    if (!["x", "y", "width", "height", "rx", "ry"].includes(attr.name)) {
      path.setAttribute(attr.name, attr.value);
    }
  });

  Object.entries(rect.dataset).forEach(([key, value]) => {
    path.dataset[key] = value;
  });

  const frame = rectangleFrame(rect);
  path.dataset.roundedRect = "true";
  path.dataset.closed = "true";
  path.dataset.shape = "true";
  path.dataset.rectX = frame.x;
  path.dataset.rectY = frame.y;
  path.dataset.rectWidth = frame.width;
  path.dataset.rectHeight = frame.height;
  path.dataset.cornerTl = 0;
  path.dataset.cornerTr = 0;
  path.dataset.cornerBr = 0;
  path.dataset.cornerBl = 0;
  path.setAttribute(
    "d",
    roundedRectanglePathD(frame, { tl: 0, tr: 0, br: 0, bl: 0 })
  );

  rect.replaceWith(path);

  selectedItems = selectedItems.map(item => item === rect ? path : item);
  if (selected === rect) selected = path;

  applyLayerState(path);
  applyObjectTransform(path);
  renderLayers();
  return path;
}

function rectangleCornerLocalPoint(element, corner) {
  const { x, y, width: w, height: h } = rectangleFrame(element);
  return {
    tl: { x, y },
    tr: { x: x + w, y },
    br: { x: x + w, y: y + h },
    bl: { x, y: y + h }
  }[corner];
}

function cornerInwardDirection(corner) {
  return {
    tl: { x: 1, y: 1 },
    tr: { x: -1, y: 1 },
    br: { x: -1, y: -1 },
    bl: { x: 1, y: -1 }
  }[corner];
}

function toggleRoundedCorner(corner) {
  if (!selected || selectedItems.length !== 1) return;

  if (selected.tagName === "rect") {
    selected = convertRectToCornerEditablePath(selected);
    selectedItems = [selected];
  }

  if (selected.dataset.roundedRect !== "true") return;

  if (roundedCornerSelection.has(corner)) {
    roundedCornerSelection.delete(corner);
  } else {
    roundedCornerSelection.add(corner);
  }

  drawSelection();
}


function primitiveVertexPoints(element) {
  if (!element) return [];

  if (
    element.tagName === "rect" ||
    element.dataset.roundedRect === "true"
  ) {
    const frame =
      rectangleFrame(element);

    return [
      { x: frame.x, y: frame.y },
      { x: frame.x + frame.width, y: frame.y },
      { x: frame.x + frame.width, y: frame.y + frame.height },
      { x: frame.x, y: frame.y + frame.height }
    ];
  }

  if (
    element.tagName === "polygon" ||
    element.dataset.roundedPolygon === "true"
  ) {
    return polygonVertices(element);
  }

  if (element.tagName === "ellipse") {
    const cx =
      Number(
        element.getAttribute("cx") || 0
      );

    const cy =
      Number(
        element.getAttribute("cy") || 0
      );

    const rx =
      Number(
        element.getAttribute("rx") || 0
      );

    const ry =
      Number(
        element.getAttribute("ry") || 0
      );

    return [
      { x: cx + rx, y: cy },
      { x: cx, y: cy + ry },
      { x: cx - rx, y: cy },
      { x: cx, y: cy - ry }
    ];
  }

  return [];
}

function drawPrimitiveVertexHandles(
  element
) {
  primitiveVertexPoints(
    element
  ).forEach(
    (point, index) => {
      const canvasPoint =
        canvasPointFromLocal(
          element,
          point.x,
          point.y
        );

      selectionOverlay.appendChild(
        svgEl(
          "rect",
          {
            x: canvasPoint.x - 4.5,
            y: canvasPoint.y - 4.5,
            width: 9,
            height: 9,
            rx: 1,
            class:
              selectedAnchorIndices.has(index)
                ? "anchor-handle anchor-selected primitive-vertex-handle"
                : "anchor-handle primitive-vertex-handle",
            "data-primitive-vertex-index":
              index
          }
        )
      );
    }
  );
}

function convertPrimitiveForVertexDrag(
  element
) {
  if (!element) return null;

  /*
   * Rounded rectangle/polygon paths use a separate parametric corner model.
   * Convert their visible geometry into ordinary editable anchors before
   * allowing free vertex movement.
   */
  if (
    element.dataset.roundedRect === "true"
  ) {
    const frame =
      rectangleFrame(element);

    const proxy =
      document.createElementNS(
        SVG_NS,
        "rect"
      );

    copyElementAttributes(
      element,
      proxy
    );

    proxy.setAttribute(
      "x",
      frame.x
    );

    proxy.setAttribute(
      "y",
      frame.y
    );

    proxy.setAttribute(
      "width",
      frame.width
    );

    proxy.setAttribute(
      "height",
      frame.height
    );

    Object.entries(
      element.dataset
    ).forEach(
      ([key, value]) => {
        proxy.dataset[key] =
          value;
      }
    );

    element.replaceWith(
      proxy
    );

    selected = proxy;
    selectedItems = [proxy];

    return convertElementToPath(
      proxy
    );
  }

  if (
    element.dataset.roundedPolygon ===
      "true"
  ) {
    const proxy =
      document.createElementNS(
        SVG_NS,
        "polygon"
      );

    copyElementAttributes(
      element,
      proxy
    );

    proxy.setAttribute(
      "points",
      polygonVertices(element)
        .map(
          point =>
            `${point.x},${point.y}`
        )
        .join(" ")
    );

    Object.entries(
      element.dataset
    ).forEach(
      ([key, value]) => {
        proxy.dataset[key] =
          value;
      }
    );

    element.replaceWith(
      proxy
    );

    selected = proxy;
    selectedItems = [proxy];

    return convertElementToPath(
      proxy
    );
  }

  return convertElementToPath(
    element
  );
}

function beginPrimitiveVertexDrag(
  handle,
  point
) {
  if (
    !selected ||
    handle.dataset
      .primitiveVertexIndex ===
      undefined
  ) {
    return false;
  }

  const index =
    Number(
      handle.dataset
        .primitiveVertexIndex
    );

  const source =
    selected;

  const converted =
    convertPrimitiveForVertexDrag(
      source
    );

  if (
    !converted ||
    converted === source ||
    !Array.isArray(
      converted._anchors
    ) ||
    !converted._anchors[index]
  ) {
    return false;
  }

  selected = converted;
  selectedItems = [converted];

  if (
    !selectedAnchorIndices.has(
      index
    )
  ) {
    setVertexAnchorSelection(
      index,
      false
    );
  } else {
    selectedAnchorIndex =
      index;
  }

  const t =
    getTranslation(
      converted
    );

  editDrag = {
    type: "anchor",
    index,
    indices:
      [...selectedAnchorIndices],
    start: point,
    tx: t.x,
    ty: t.y
  };

  updatePropertyControls();
  renderLayers();

  return true;
}


function drawRectangleCornerControls() {
  if (!selected || !isCornerEditableRectangle(selected)) return;

  const radii = rectangleCornerRadii(selected);
  const baseInset = 14 / Math.max(zoom, 0.05);

  ["tl", "tr", "br", "bl"].forEach(corner => {
    const localCorner = rectangleCornerLocalPoint(selected, corner);
    const canvasCorner = canvasPointFromLocal(
      selected,
      localCorner.x,
      localCorner.y
    );

    const direction = cornerInwardDirection(corner);
    const selectorInset =
      10 /
      Math.max(
        zoom,
        0.05
      );

    const localSelector = {
      x:
        localCorner.x +
        direction.x *
          selectorInset,
      y:
        localCorner.y +
        direction.y *
          selectorInset
    };

    const canvasSelector =
      canvasPointFromLocal(
        selected,
        localSelector.x,
        localSelector.y
      );

    selectionOverlay.appendChild(svgEl("circle", {
      cx: canvasSelector.x,
      cy: canvasSelector.y,
      r: 4,
      class: `corner-round-vertex corner-round-widget${roundedCornerSelection.has(corner) ? " active" : ""}`,
      "data-corner-select": corner
    }));

    if (!roundedCornerSelection.has(corner)) return;

    const distance = Math.max(
      baseInset + 8 / Math.max(zoom, 0.05),
      Number(radii[corner] || 0)
    );
    const localHandle = {
      x: localCorner.x + direction.x * distance,
      y: localCorner.y + direction.y * distance
    };
    const canvasHandle = canvasPointFromLocal(
      selected,
      localHandle.x,
      localHandle.y
    );

    selectionOverlay.appendChild(svgEl("line", {
      x1: canvasCorner.x,
      y1: canvasCorner.y,
      x2: canvasHandle.x,
      y2: canvasHandle.y,
      class: "corner-radius-line"
    }));

    selectionOverlay.appendChild(svgEl("circle", {
      cx: canvasHandle.x,
      cy: canvasHandle.y,
      r: 5,
      class: "corner-radius-handle",
      "data-handle": "corner-radius",
      "data-radius-corner": corner
    }));
  });
}


const MIN_ROUNDABLE_CORNER_ANGLE = 25;

function isCornerEditablePolygon(element) {
  return Boolean(element) && (
    element.tagName === "polygon" ||
    element.dataset.roundedPolygon === "true"
  );
}

function polygonVertices(element) {
  if (element.dataset.roundedPolygon === "true") {
    try {
      const vertices = JSON.parse(element.dataset.polygonVertices || "[]");
      if (Array.isArray(vertices)) return vertices;
    } catch (error) {
      console.warn("Could not parse rounded polygon vertices.", error);
    }
  }

  if (element.tagName === "polygon") {
    return (element.getAttribute("points") || "")
      .trim()
      .split(/\s+/)
      .map(pair => pair.split(",").map(Number))
      .filter(pair => pair.length === 2 && pair.every(Number.isFinite))
      .map(([x, y]) => ({ x, y }));
  }

  return [];
}

function polygonCornerRadii(element, count = polygonVertices(element).length) {
  try {
    const values = JSON.parse(element.dataset.cornerRadii || "[]");
    if (Array.isArray(values) && values.length === count) {
      return values.map(value => Math.max(0, Number(value || 0)));
    }
  } catch (error) {
    console.warn("Could not parse polygon corner radii.", error);
  }

  return Array(count).fill(0);
}

function vectorLength(x, y) {
  return Math.hypot(x, y);
}

function polygonCornerAngle(points, index) {
  const count = points.length;
  if (count < 3) return 0;

  const prev = points[(index - 1 + count) % count];
  const curr = points[index];
  const next = points[(index + 1) % count];

  const ax = prev.x - curr.x;
  const ay = prev.y - curr.y;
  const bx = next.x - curr.x;
  const by = next.y - curr.y;

  const aLen = Math.max(1e-9, vectorLength(ax, ay));
  const bLen = Math.max(1e-9, vectorLength(bx, by));
  const dot = (ax * bx + ay * by) / (aLen * bLen);
  const clamped = Math.max(-1, Math.min(1, dot));

  return Math.acos(clamped) * 180 / Math.PI;
}

function isRoundablePolygonCorner(points, index) {
  return polygonCornerAngle(points, index) >= MIN_ROUNDABLE_CORNER_ANGLE;
}

function polygonCornerMaxRadius(points, index) {
  const count = points.length;
  if (count < 3 || !isRoundablePolygonCorner(points, index)) return 0;

  const prev = points[(index - 1 + count) % count];
  const curr = points[index];
  const next = points[(index + 1) % count];

  const prevLen = vectorLength(prev.x - curr.x, prev.y - curr.y);
  const nextLen = vectorLength(next.x - curr.x, next.y - curr.y);
  const angle = polygonCornerAngle(points, index) * Math.PI / 180;
  const tanHalf = Math.max(1e-6, Math.tan(angle / 2));

  /*
   * Radius r maps to tangent distance d = r / tan(theta/2).
   * Keep d below 45% of either adjacent edge so neighboring rounds do not
   * collide under ordinary editing.
   */
  const maxTangentDistance = Math.min(prevLen, nextLen) * 0.45;
  return Math.max(0, maxTangentDistance * tanHalf);
}

function roundedPolygonGeometry(points, radii) {
  const count = points.length;
  if (count < 3) return { d: "", tangents: [] };

  const tangents = points.map((curr, index) => {
    const prev = points[(index - 1 + count) % count];
    const next = points[(index + 1) % count];
    const angle = polygonCornerAngle(points, index) * Math.PI / 180;
    const radius = isRoundablePolygonCorner(points, index)
      ? Math.min(
          Math.max(0, Number(radii[index] || 0)),
          polygonCornerMaxRadius(points, index)
        )
      : 0;

    const prevDx = prev.x - curr.x;
    const prevDy = prev.y - curr.y;
    const nextDx = next.x - curr.x;
    const nextDy = next.y - curr.y;
    const prevLen = Math.max(1e-9, vectorLength(prevDx, prevDy));
    const nextLen = Math.max(1e-9, vectorLength(nextDx, nextDy));

    const tangentDistance = radius > 0
      ? Math.min(
          radius / Math.max(1e-6, Math.tan(angle / 2)),
          prevLen * 0.45,
          nextLen * 0.45
        )
      : 0;

    return {
      radius,
      incoming: {
        x: curr.x + (prevDx / prevLen) * tangentDistance,
        y: curr.y + (prevDy / prevLen) * tangentDistance
      },
      outgoing: {
        x: curr.x + (nextDx / nextLen) * tangentDistance,
        y: curr.y + (nextDy / nextLen) * tangentDistance
      }
    };
  });

  let d = `M ${tangents[0].outgoing.x} ${tangents[0].outgoing.y}`;

  for (let step = 1; step <= count; step++) {
    const index = step % count;
    const curr = points[index];
    const tangent = tangents[index];

    d += ` L ${tangent.incoming.x} ${tangent.incoming.y}`;

    if (tangent.radius > 0) {
      d += ` Q ${curr.x} ${curr.y} ${tangent.outgoing.x} ${tangent.outgoing.y}`;
    } else {
      d += ` L ${curr.x} ${curr.y}`;
    }
  }

  d += " Z";
  return { d, tangents };
}

function updateRoundedPolygonPath(element) {
  if (!element || element.dataset.roundedPolygon !== "true") return;

  const points = polygonVertices(element);
  const radii = polygonCornerRadii(element, points.length).map((radius, index) =>
    Math.min(radius, polygonCornerMaxRadius(points, index))
  );

  element.dataset.cornerRadii = JSON.stringify(radii);
  element.setAttribute("d", roundedPolygonGeometry(points, radii).d);
  applyObjectTransform(element);
}

function convertPolygonToCornerEditablePath(polygon) {
  if (!polygon || polygon.tagName !== "polygon") return polygon;

  const points = polygonVertices(polygon);
  const path = document.createElementNS(SVG_NS, "path");

  [...polygon.attributes].forEach(attr => {
    if (attr.name !== "points") {
      path.setAttribute(attr.name, attr.value);
    }
  });

  Object.entries(polygon.dataset).forEach(([key, value]) => {
    path.dataset[key] = value;
  });

  path.dataset.roundedPolygon = "true";
  path.dataset.closed = "true";
  path.dataset.shape = "true";
  path.dataset.polygonVertices = JSON.stringify(points);
  path.dataset.cornerRadii = JSON.stringify(Array(points.length).fill(0));
  path.setAttribute(
    "d",
    roundedPolygonGeometry(points, Array(points.length).fill(0)).d
  );

  polygon.replaceWith(path);

  selectedItems = selectedItems.map(item => item === polygon ? path : item);
  if (selected === polygon) selected = path;

  applyLayerState(path);
  applyObjectTransform(path);
  renderLayers();

  return path;
}

function polygonCornerBisectorPoint(points, index, distance) {
  const count = points.length;
  const prev = points[(index - 1 + count) % count];
  const curr = points[index];
  const next = points[(index + 1) % count];

  const ax = prev.x - curr.x;
  const ay = prev.y - curr.y;
  const bx = next.x - curr.x;
  const by = next.y - curr.y;
  const aLen = Math.max(1e-9, vectorLength(ax, ay));
  const bLen = Math.max(1e-9, vectorLength(bx, by));

  let dx = ax / aLen + bx / bLen;
  let dy = ay / aLen + by / bLen;
  const len = Math.max(1e-9, vectorLength(dx, dy));

  dx /= len;
  dy /= len;

  /*
   * The summed unit vectors point into the smaller wedge. For the regular
   * polygon/star primitives in this editor that is the intended interior
   * direction for the rounding handle.
   */
  return {
    x: curr.x + dx * distance,
    y: curr.y + dy * distance
  };
}

function togglePolygonCorner(index) {
  if (!selected || selectedItems.length !== 1) return;

  if (selected.tagName === "polygon") {
    selected = convertPolygonToCornerEditablePath(selected);
    selectedItems = [selected];
  }

  if (selected.dataset.roundedPolygon !== "true") return;

  const points = polygonVertices(selected);
  if (!isRoundablePolygonCorner(points, index)) return;

  const key = `p${index}`;
  if (roundedCornerSelection.has(key)) {
    roundedCornerSelection.delete(key);
  } else {
    roundedCornerSelection.add(key);
  }

  drawSelection();
}

function drawPolygonCornerControls() {
  if (!selected || !isCornerEditablePolygon(selected)) return;

  const points = polygonVertices(selected);
  const radii = polygonCornerRadii(selected, points.length);
  const baseInset = 14 / Math.max(zoom, 0.05);

  points.forEach((point, index) => {
    const roundable = isRoundablePolygonCorner(points, index);
    const key = `p${index}`;
    const active = roundedCornerSelection.has(key);
    const canvasCorner = canvasPointFromLocal(selected, point.x, point.y);

    const selectorInset =
      10 /
      Math.max(
        zoom,
        0.05
      );

    const localSelector =
      polygonCornerBisectorPoint(
        points,
        index,
        selectorInset
      );

    const canvasSelector =
      canvasPointFromLocal(
        selected,
        localSelector.x,
        localSelector.y
      );

    selectionOverlay.appendChild(svgEl("circle", {
      cx: canvasSelector.x,
      cy: canvasSelector.y,
      r: 4,
      class:
        `corner-round-vertex corner-round-widget${active ? " active" : ""}` +
        `${roundable ? "" : " disabled"}`,
      "data-polygon-corner-select": index
    }));

    if (!roundable || !active) return;

    const radius = Number(radii[index] || 0);
    const handleDistance = Math.max(
      baseInset + 8 / Math.max(zoom, 0.05),
      radius
    );
    const localHandle = polygonCornerBisectorPoint(
      points,
      index,
      handleDistance
    );
    const canvasHandle = canvasPointFromLocal(
      selected,
      localHandle.x,
      localHandle.y
    );

    selectionOverlay.appendChild(svgEl("line", {
      x1: canvasCorner.x,
      y1: canvasCorner.y,
      x2: canvasHandle.x,
      y2: canvasHandle.y,
      class: "corner-radius-line"
    }));

    selectionOverlay.appendChild(svgEl("circle", {
      cx: canvasHandle.x,
      cy: canvasHandle.y,
      r: 5,
      class: "corner-radius-handle",
      "data-handle": "polygon-corner-radius",
      "data-radius-index": index
    }));
  });
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

function addHandle(x, y, kind, cursorClass = "") {
  const h = svgEl("rect", {
    x: x - 4,
    y: y - 4,
    width: 8,
    height: 8,
    rx: 1,
    class: `vector-handle ${cursorClass}`,
    "data-handle": kind
  });
  selectionOverlay.appendChild(h);
}



function selectedVertexRefKey(
  ref
) {
  return ref
    ? `${ref.pathId}:${ref.anchor}`
    : "";
}

function selectedVertexRefsPruned() {
  selectedVertexRefs =
    selectedVertexRefs.filter(
      ref => {
        const path =
          pathForConstraintId(
            ref.pathId
          );

        return Boolean(
          path &&
          Array.isArray(
            path._anchors
          ) &&
          path._anchors[
            ref.anchor
          ]
        );
      }
    );

  return [
    ...selectedVertexRefs
  ];
}

function clearSelectedVertexRefs() {
  selectedVertexRefs =
    [];
}

function selectedVertexRefForPathAnchor(
  path,
  index
) {
  if (
    !path ||
    path.tagName !==
      "path"
  ) {
    return null;
  }

  return {
    pathId:
      ensurePathConstraintId(
        path
      ),
    anchor:
      Number(index)
  };
}

function toggleSelectedVertexRef(
  path,
  index,
  additive
) {
  const ref =
    selectedVertexRefForPathAnchor(
      path,
      index
    );

  if (
    !ref ||
    !Number.isInteger(
      ref.anchor
    ) ||
    !path._anchors?.[
      ref.anchor
    ]
  ) {
    return;
  }

  const key =
    selectedVertexRefKey(
      ref
    );

  if (!additive) {
    selectedVertexRefs = [
      ref
    ];
  } else {
    const existing =
      selectedVertexRefs.findIndex(
        item =>
          selectedVertexRefKey(
            item
          ) ===
          key
      );

    if (
      existing >= 0
    ) {
      selectedVertexRefs.splice(
        existing,
        1
      );
    } else {
      selectedVertexRefs.push(
        ref
      );
    }
  }
}

function selectedConstraintVertexRefs() {
  return selectedVertexRefsPruned();
}

function selectedVertexRefIsSelected(
  path,
  index
) {
  const ref =
    selectedVertexRefForPathAnchor(
      path,
      index
    );

  if (!ref) return false;

  const key =
    selectedVertexRefKey(
      ref
    );

  return selectedVertexRefsPruned()
    .some(
      item =>
        selectedVertexRefKey(
          item
        ) ===
        key
    );
}

function drawSelectedPathsVertexHandles() {
  if (
    activeTool !==
      "vertex"
  ) {
    return;
  }

  selectedItems
    .filter(
      path =>
        path &&
        path.tagName ===
          "path"
    )
    .forEach(
      path => {
        normalizePathForEditing(
          path
        );

        if (
          !Array.isArray(
            path._anchors
          )
        ) {
          return;
        }

        ensurePathConstraintId(
          path
        );

        path._anchors.forEach(
          (
            anchor,
            index
          ) => {
            const point =
              canvasPointFromLocal(
                path,
                anchor.x,
                anchor.y
              );

            const selectedRef =
              selectedVertexRefIsSelected(
                path,
                index
              );

            const handle =
              svgEl(
                "rect",
                {
                  x:
                    point.x -
                    4.5,
                  y:
                    point.y -
                    4.5,
                  width:
                    9,
                  height:
                    9,
                  class:
                    selectedRef
                      ? "anchor-handle anchor-selected"
                      : "anchor-handle",
                  "data-anchor-index":
                    index,
                  "data-multipath-vertex":
                    "true"
                }
              );

            handle.__vertexOwnerPath =
              path;

            selectionOverlay.appendChild(
              handle
            );
          }
        );
      }
    );
}


function setVertexAnchorSelection(
  index,
  additive = false
) {
  const nextIndex =
    Number(index);

  if (!Number.isInteger(nextIndex)) {
    return;
  }

  if (additive) {
    if (
      selectedAnchorIndices.has(
        nextIndex
      )
    ) {
      selectedAnchorIndices.delete(
        nextIndex
      );

      if (
        selectedAnchorIndex ===
        nextIndex
      ) {
        selectedAnchorIndex =
          [...selectedAnchorIndices]
            .at(-1) ?? null;
      }
    } else {
      selectedAnchorIndices.add(
        nextIndex
      );

      selectedAnchorIndex =
        nextIndex;
    }
  } else {
    selectedAnchorIndices =
      new Set([nextIndex]);

    selectedAnchorIndex =
      nextIndex;
  }

  if (
    selected &&
    selected.tagName ===
      "path"
  ) {
    toggleSelectedVertexRef(
      selected,
      nextIndex,
      additive
    );
  }

  /*
   * Vertex Selection is the source of truth for CAD constraints.
   * Any normal anchor selection immediately becomes visible to the
   * constraint maker rather than requiring a second private picker state.
   */
  if (
    geometryConstraintsPanelRequested &&
    selectedConstraintVertexRefs().length === 2
  ) {
    constraintMakerSelectionFromCurrentVertexSelection();
  }
}

function vertexPointsForElement(
  element
) {
  if (!element) return [];

  if (
    element.tagName === "path" &&
    Array.isArray(element._anchors)
  ) {
    return element._anchors.map(
      (anchor, index) => ({
        index,
        x: anchor.x,
        y: anchor.y
      })
    );
  }

  return primitiveVertexPoints(
    element
  ).map(
    (point, index) => ({
      index,
      x: point.x,
      y: point.y
    })
  );
}

function vertexIndicesInsideBounds(
  element,
  bounds
) {
  return vertexPointsForElement(
    element
  )
    .filter(vertex => {
      const point =
        canvasPointFromLocal(
          element,
          vertex.x,
          vertex.y
        );

      return pointInRect(
        point,
        bounds
      );
    })
    .map(vertex =>
      vertex.index
    );
}

function currentVertexMarqueeBounds(
  point
) {
  if (!vertexMarquee) {
    return null;
  }

  return {
    left: Math.min(
      vertexMarquee.start.x,
      point.x
    ),
    top: Math.min(
      vertexMarquee.start.y,
      point.y
    ),
    right: Math.max(
      vertexMarquee.start.x,
      point.x
    ),
    bottom: Math.max(
      vertexMarquee.start.y,
      point.y
    )
  };
}

function beginVertexMarquee(
  point,
  additive
) {
  const paths =
    selectedItems.filter(
      item =>
        item?.tagName ===
          "path"
    );

  if (!paths.length) {
    return false;
  }

  vertexMarquee = {
    start:
      point,
    current:
      point,
    additive,
    baseRefs:
      additive
        ? selectedVertexRefsPruned()
        : []
  };

  if (!additive) {
    clearSelectedVertexRefs();
    selectedAnchorIndices.clear();
    selectedAnchorIndex =
      null;
  }

  return true;
}


function updateVertexMarquee(
  point
) {
  if (!vertexMarquee) {
    return;
  }

  vertexMarquee.current =
    point;

  const bounds =
    currentVertexMarqueeBounds(
      point
    );

  const hitRefs =
    [];

  selectedItems
    .filter(
      item =>
        item?.tagName ===
          "path"
    )
    .forEach(
      path => {
        normalizePathForEditing(
          path
        );

        const pathId =
          ensurePathConstraintId(
            path
          );

        vertexIndicesInsideBounds(
          path,
          bounds
        ).forEach(
          index => {
            hitRefs.push({
              pathId,
              anchor:
                index
            });
          }
        );
      }
    );

  const map =
    new Map();

  [
    ...vertexMarquee.baseRefs,
    ...hitRefs
  ].forEach(
    ref => {
      map.set(
        selectedVertexRefKey(
          ref
        ),
        ref
      );
    }
  );

  selectedVertexRefs =
    [
      ...map.values()
    ];

  if (
    selected &&
    selected.tagName ===
      "path"
  ) {
    const selectedPathId =
      ensurePathConstraintId(
        selected
      );

    const indices =
      selectedVertexRefs
        .filter(
          ref =>
            ref.pathId ===
              selectedPathId
        )
        .map(
          ref =>
            ref.anchor
        );

    selectedAnchorIndices =
      new Set(
        indices
      );

    selectedAnchorIndex =
      indices.at(-1) ??
      null;
  }

  drawSelection();
  drawMarquee(
    bounds
  );
}


function addAnchorHandle(x, y, index) {
  const isSelected =
    selectedAnchorIndices.has(index) ||
    index === selectedAnchorIndex;

  const h = svgEl("rect", {
    x: x - 4.5,
    y: y - 4.5,
    width: 9,
    height: 9,
    class:
      isSelected
        ? "anchor-handle anchor-selected"
        : "anchor-handle",
    "data-anchor-index": index
  });
  selectionOverlay.appendChild(h);
}

function addControlHandle(ax, ay, x, y, index, side) {
  if (Math.hypot(x - ax, y - ay) < 0.5) return;

  selectionOverlay.appendChild(svgEl("line", {
    x1: ax, y1: ay, x2: x, y2: y, class: "control-line"
  }));

  selectionOverlay.appendChild(svgEl("circle", {
    cx: x, cy: y, r: 4,
    class: "control-handle",
    "data-control-index": index,
    "data-control-side": side
  }));
}

function drawPathHandles() {
  const anchors = selected._anchors || [];

  anchors.forEach((a, i) => {
    const anchor = canvasPointFromLocal(selected, a.x, a.y);
    const inPoint = canvasPointFromLocal(selected, a.inX, a.inY);
    const outPoint = canvasPointFromLocal(selected, a.outX, a.outY);

    addControlHandle(
      anchor.x, anchor.y,
      inPoint.x, inPoint.y,
      i, "in"
    );

    addControlHandle(
      anchor.x, anchor.y,
      outPoint.x, outPoint.y,
      i, "out"
    );
  });

  anchors.forEach((a, i) => {
    const p = canvasPointFromLocal(selected, a.x, a.y);
    addAnchorHandle(p.x, p.y, i);
  });

  if (activeTool === "vertex") {
    drawPathLiveCornerControls();
  }

  if (
    activeTool === "pen" &&
    activePath === selected &&
    anchors.length >= 2
  ) {
    const first = canvasPointFromLocal(
      selected,
      anchors[0].x,
      anchors[0].y
    );

    const closeTarget = svgEl("circle", {
      cx: first.x,
      cy: first.y,
      r: 8,
      class: "pen-close-target",
      "data-pen-close": "true"
    });

    selectionOverlay.appendChild(closeTarget);
  }

  if (activeTool === "select" && activePath !== selected) {
    drawRotationHandleForSelected();
  }
}

function elementCanvasBounds(element) {
  const box =
    editableLocalBounds(
      element
    );

  const corners = [
    canvasPointFromLocal(element, box.x, box.y),
    canvasPointFromLocal(element, box.x + box.width, box.y),
    canvasPointFromLocal(element, box.x + box.width, box.y + box.height),
    canvasPointFromLocal(element, box.x, box.y + box.height)
  ];

  return {
    left: Math.min(...corners.map(p => p.x)),
    top: Math.min(...corners.map(p => p.y)),
    right: Math.max(...corners.map(p => p.x)),
    bottom: Math.max(...corners.map(p => p.y))
  };
}

function rectsIntersect(a, b) {
  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}

function pointInRect(point, rect) {
  return (
    point.x >= rect.left &&
    point.x <= rect.right &&
    point.y >= rect.top &&
    point.y <= rect.bottom
  );
}

function expandRect(rect, amount) {
  return {
    left: rect.left - amount,
    top: rect.top - amount,
    right: rect.right + amount,
    bottom: rect.bottom + amount
  };
}

function orientation(a, b, c) {
  const value =
    (b.y - a.y) * (c.x - b.x) -
    (b.x - a.x) * (c.y - b.y);

  if (Math.abs(value) < 1e-9) return 0;
  return value > 0 ? 1 : 2;
}

function onSegment(a, b, c) {
  return (
    b.x <= Math.max(a.x, c.x) + 1e-9 &&
    b.x >= Math.min(a.x, c.x) - 1e-9 &&
    b.y <= Math.max(a.y, c.y) + 1e-9 &&
    b.y >= Math.min(a.y, c.y) - 1e-9
  );
}

function segmentsIntersect(p1, q1, p2, q2) {
  const o1 = orientation(p1, q1, p2);
  const o2 = orientation(p1, q1, q2);
  const o3 = orientation(p2, q2, p1);
  const o4 = orientation(p2, q2, q1);

  if (o1 !== o2 && o3 !== o4) return true;
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;

  return false;
}

function segmentIntersectsRect(a, b, rect) {
  if (pointInRect(a, rect) || pointInRect(b, rect)) return true;

  const tl = { x: rect.left, y: rect.top };
  const tr = { x: rect.right, y: rect.top };
  const br = { x: rect.right, y: rect.bottom };
  const bl = { x: rect.left, y: rect.bottom };

  return (
    segmentsIntersect(a, b, tl, tr) ||
    segmentsIntersect(a, b, tr, br) ||
    segmentsIntersect(a, b, br, bl) ||
    segmentsIntersect(a, b, bl, tl)
  );
}

function localPoint(element, point) {
  const t = getTranslation(element);
  return {
    x: point.x - t.x,
    y: point.y - t.y
  };
}

function marqueeCorners(rect) {
  return [
    { x: rect.left, y: rect.top },
    { x: rect.right, y: rect.top },
    { x: rect.right, y: rect.bottom },
    { x: rect.left, y: rect.bottom }
  ];
}

function ellipseIntersectsRect(element, rect) {
  const t = getTranslation(element);
  const cx = Number(element.getAttribute("cx")) + t.x;
  const cy = Number(element.getAttribute("cy")) + t.y;
  const rx = Math.abs(Number(element.getAttribute("rx")));
  const ry = Math.abs(Number(element.getAttribute("ry")));

  if (rx <= 0 || ry <= 0) return false;

  const fillValue = element.getAttribute("fill");
  const hasFill = fillValue && fillValue !== "none";
  const strokeWidthValue = Number(element.getAttribute("stroke-width") || 0);
  const hasStroke =
    element.getAttribute("stroke") &&
    element.getAttribute("stroke") !== "none" &&
    strokeWidthValue > 0;

  const nearestX = Math.max(rect.left, Math.min(cx, rect.right));
  const nearestY = Math.max(rect.top, Math.min(cy, rect.bottom));

  const normalized =
    ((nearestX - cx) ** 2) / (rx ** 2) +
    ((nearestY - cy) ** 2) / (ry ** 2);

  if (hasFill && normalized <= 1) return true;

  if (hasStroke) {
    const outerRx = rx + strokeWidthValue / 2;
    const outerRy = ry + strokeWidthValue / 2;
    const innerRx = Math.max(0.0001, rx - strokeWidthValue / 2);
    const innerRy = Math.max(0.0001, ry - strokeWidthValue / 2);

    const outer =
      ((nearestX - cx) ** 2) / (outerRx ** 2) +
      ((nearestY - cy) ** 2) / (outerRy ** 2);

    if (outer <= 1) {
      const corners = marqueeCorners(rect);
      const allDeepInside = corners.every(p => {
        const value =
          ((p.x - cx) ** 2) / (innerRx ** 2) +
          ((p.y - cy) ** 2) / (innerRy ** 2);
        return value < 1;
      });

      if (!allDeepInside) return true;
    }
  }

  return false;
}

function lineIntersectsRect(element, rect) {
  const t = getTranslation(element);
  const halfStroke = Number(element.getAttribute("stroke-width") || 0) / 2;
  const hitRect = expandRect(rect, halfStroke);

  return segmentIntersectsRect(
    {
      x: Number(element.getAttribute("x1")) + t.x,
      y: Number(element.getAttribute("y1")) + t.y
    },
    {
      x: Number(element.getAttribute("x2")) + t.x,
      y: Number(element.getAttribute("y2")) + t.y
    },
    hitRect
  );
}

function pathIntersectsRect(element, rect) {
  const t = getTranslation(element);
  const strokeWidthValue = Number(element.getAttribute("stroke-width") || 0);
  const hasStroke =
    element.getAttribute("stroke") &&
    element.getAttribute("stroke") !== "none" &&
    strokeWidthValue > 0;

  const fillValue = element.getAttribute("fill");
  const hasFill = fillValue && fillValue !== "none";
  const strokeRect = expandRect(rect, hasStroke ? strokeWidthValue / 2 : 0);

  let length = 0;
  try {
    length = element.getTotalLength();
  } catch {
    return false;
  }

  if (!Number.isFinite(length) || length <= 0) return false;

  const steps = Math.max(24, Math.min(300, Math.ceil(length / 6)));
  let previous = null;

  for (let i = 0; i <= steps; i++) {
    const p = element.getPointAtLength((length * i) / steps);
    const current = { x: p.x + t.x, y: p.y + t.y };

    if (pointInRect(current, hasStroke ? strokeRect : rect)) {
      return true;
    }

    if (previous && segmentIntersectsRect(previous, current, hasStroke ? strokeRect : rect)) {
      return true;
    }

    previous = current;
  }

  if (hasFill && typeof element.isPointInFill === "function") {
    for (const corner of marqueeCorners(rect)) {
      const lp = localPoint(element, corner);
      const p = new DOMPoint(lp.x, lp.y);
      try {
        if (element.isPointInFill(p)) return true;
      } catch {
        break;
      }
    }
  }

  return false;
}

function rectShapeIntersectsRect(element, rect) {
  const t = getTranslation(element);
  const x = Number(element.getAttribute("x")) + t.x;
  const y = Number(element.getAttribute("y")) + t.y;
  const width = Math.abs(Number(element.getAttribute("width")));
  const height = Math.abs(Number(element.getAttribute("height")));

  const shapeRect = {
    left: x,
    top: y,
    right: x + width,
    bottom: y + height
  };

  const fillValue = element.getAttribute("fill");
  const hasFill = fillValue && fillValue !== "none";
  const strokeWidthValue = Number(element.getAttribute("stroke-width") || 0);
  const hasStroke =
    element.getAttribute("stroke") &&
    element.getAttribute("stroke") !== "none" &&
    strokeWidthValue > 0;

  if (hasFill && rectsIntersect(shapeRect, rect)) return true;

  if (hasStroke) {
    const outer = expandRect(shapeRect, strokeWidthValue / 2);
    if (!rectsIntersect(outer, rect)) return false;

    const inner = {
      left: shapeRect.left + strokeWidthValue / 2,
      top: shapeRect.top + strokeWidthValue / 2,
      right: shapeRect.right - strokeWidthValue / 2,
      bottom: shapeRect.bottom - strokeWidthValue / 2
    };

    if (
      inner.left >= inner.right ||
      inner.top >= inner.bottom
    ) {
      return true;
    }

    const marqueeFullyInsideInner =
      rect.left > inner.left &&
      rect.right < inner.right &&
      rect.top > inner.top &&
      rect.bottom < inner.bottom;

    return !marqueeFullyInsideInner;
  }

  return false;
}

function shapeIntersectsMarquee(element, rect) {
  if (!element || !element.isConnected) return false;

  if (isGroup(element)) {
    return rectsIntersect(elementCanvasBounds(element), rect);
  }

  if (Math.abs(getRotation(element)) > 0.0001) {
    const steps = 10;

    for (let i = 0; i <= steps; i++) {
      const x = rect.left + (rect.right - rect.left) * (i / steps);
      if (
        pointInsideShape(element, { x, y: rect.top }) ||
        pointInsideShape(element, { x, y: rect.bottom })
      ) {
        return true;
      }
    }

    for (let i = 0; i <= steps; i++) {
      const y = rect.top + (rect.bottom - rect.top) * (i / steps);
      if (
        pointInsideShape(element, { x: rect.left, y }) ||
        pointInsideShape(element, { x: rect.right, y })
      ) {
        return true;
      }
    }

    const b = elementCanvasBounds(element);
    if (
      pointInRect({ x: b.left, y: b.top }, rect) ||
      pointInRect({ x: b.right, y: b.bottom }, rect)
    ) {
      return true;
    }
  }

  if (element.tagName === "polygon") {
    const t = getTranslation(element);
    const points = (element.getAttribute("points") || "")
      .trim()
      .split(/\s+/)
      .map(pair => pair.split(",").map(Number))
      .filter(pair => pair.length === 2 && pair.every(Number.isFinite))
      .map(([x, y]) => canvasPointFromLocal(element, x, y));

    if (points.some(point => pointInRect(point, rect))) return true;

    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      const b = points[(i + 1) % points.length];
      if (segmentIntersectsRect(a, b, rect)) return true;
    }

    const corners = marqueeCorners(rect);
    return corners.some(point => pointInsideShape(element, point));
  }

  if (element.tagName === "rect") {
    return rectShapeIntersectsRect(element, rect);
  }

  if (element.tagName === "ellipse") {
    return ellipseIntersectsRect(element, rect);
  }

  if (element.tagName === "line") {
    return lineIntersectsRect(element, rect);
  }

  if (element.tagName === "path") {
    return pathIntersectsRect(element, rect);
  }

  if (element.dataset.compoundShape === "true") {
    const t = getTranslation(element);

    return [...element.querySelectorAll("path")].some(child => {
      const originalTx = child.dataset.tx;
      const originalTy = child.dataset.ty;

      child.dataset.tx = t.x;
      child.dataset.ty = t.y;

      const hit = pathIntersectsRect(child, rect);

      if (originalTx === undefined) delete child.dataset.tx;
      else child.dataset.tx = originalTx;

      if (originalTy === undefined) delete child.dataset.ty;
      else child.dataset.ty = originalTy;

      return hit;
    });
  }

  return false;
}

function currentMarqueeBounds(point) {
  return {
    left: Math.min(marqueeStart.x, point.x),
    top: Math.min(marqueeStart.y, point.y),
    right: Math.max(marqueeStart.x, point.x),
    bottom: Math.max(marqueeStart.y, point.y)
  };
}

function drawMarquee(bounds) {
  const old = selectionOverlay.querySelector("#marqueeSelection");
  if (old) old.remove();

  const rect = svgEl("rect", {
    id: "marqueeSelection",
    x: bounds.left,
    y: bounds.top,
    width: bounds.right - bounds.left,
    height: bounds.bottom - bounds.top,
    fill: "#7c3aed",
    "fill-opacity": "0.10",
    stroke: "#7c3aed",
    "stroke-width": 1,
    "stroke-dasharray": "5 3",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
  });

  selectionOverlay.appendChild(rect);
}


function styleSelectionSilhouetteNode(node, primary = false) {
  if (!node || node.nodeType !== 1) return;

  const drawableTags = new Set([
    "rect", "ellipse", "circle", "line",
    "polygon", "polyline", "path"
  ]);

  if (drawableTags.has(node.tagName)) {
    node.removeAttribute("id");
    node.removeAttribute("data-object");
    node.removeAttribute("data-name");
    node.removeAttribute("data-handle");
    node.setAttribute("fill", "none");
    node.setAttribute(
      "stroke",
      primary ? "#22d3ee" : "#a78bfa"
    );
    node.setAttribute(
      "stroke-width",
      primary ? "3" : "2.25"
    );
    node.setAttribute("stroke-opacity", "1");
    node.setAttribute("vector-effect", "non-scaling-stroke");
    node.setAttribute("pointer-events", "none");
    node.classList.add("selection-silhouette");
    if (primary) node.classList.add("primary-selection-silhouette");
  }

  [...node.children].forEach(child =>
    styleSelectionSilhouetteNode(child, primary)
  );
}

function drawSelectionSilhouette(element, primary = false) {
  if (!element || !element.isConnected) return;

  const clone = element.cloneNode(true);
  clone.removeAttribute("data-object");
  clone.removeAttribute("data-name");
  clone.setAttribute("pointer-events", "none");
  clone.classList.add("selection-silhouette-root");

  styleSelectionSilhouetteNode(clone, primary);
  selectionOverlay.appendChild(clone);
}

function drawMultiSelectionOutlines() {
  selectedItems.forEach(element => {
    if (!element.isConnected) return;
    drawSelectionSilhouette(
      element,
      element === selected
    );
  });
}

function addRotationHandle(center, topMid) {
  const vx = topMid.x - center.x;
  const vy = topMid.y - center.y;
  const length = Math.max(0.001, Math.hypot(vx, vy));
  const offset = 30 / Math.max(zoom, 0.05);

  const handlePoint = {
    x: topMid.x + (vx / length) * offset,
    y: topMid.y + (vy / length) * offset
  };

  selectionOverlay.appendChild(svgEl("line", {
    x1: topMid.x,
    y1: topMid.y,
    x2: handlePoint.x,
    y2: handlePoint.y,
    class: "rotation-stem"
  }));

  selectionOverlay.appendChild(svgEl("circle", {
    cx: handlePoint.x,
    cy: handlePoint.y,
    r: 6,
    class: "rotation-handle",
    "data-handle": "rotate"
  }));
}

function drawRotationHandleForSelected() {
  if (!selected || selectedItems.length !== 1) return;

  const box =
    editableLocalBounds(
      selected
    );
  const center = canvasPointFromLocal(
    selected,
    box.x + box.width / 2,
    box.y + box.height / 2
  );

  let topMid;

  if (selected.tagName === "line") {
    const p1 = canvasPointFromLocal(
      selected,
      Number(selected.getAttribute("x1")),
      Number(selected.getAttribute("y1"))
    );
    const p2 = canvasPointFromLocal(
      selected,
      Number(selected.getAttribute("x2")),
      Number(selected.getAttribute("y2"))
    );

    const mid = {
      x: (p1.x + p2.x) / 2,
      y: (p1.y + p2.y) / 2
    };

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.max(0.001, Math.hypot(dx, dy));

    topMid = {
      x: mid.x + (dy / len) * 12,
      y: mid.y - (dx / len) * 12
    };
  } else {
    topMid = canvasPointFromLocal(
      selected,
      box.x + box.width / 2,
      box.y
    );
  }

  addRotationHandle(center, topMid);
}

function selectionUnionCanvasBounds() {
  if (!selectedItems.length) return null;

  const bounds = selectedItems
    .filter(element => element?.isConnected)
    .map(elementCanvasBounds);

  if (!bounds.length) return null;

  return {
    left: Math.min(...bounds.map(box => box.left)),
    top: Math.min(...bounds.map(box => box.top)),
    right: Math.max(...bounds.map(box => box.right)),
    bottom: Math.max(...bounds.map(box => box.bottom))
  };
}

function quickMenuButton(
  label,
  action,
  {
    title = label,
    icon = false,
    danger = false
  } = {}
) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.title = title;
  button.dataset.quickAction = action;

  if (icon) {
    button.classList.add("quick-menu-icon");
  }

  if (danger) {
    button.classList.add("quick-menu-danger");
  }

  return button;
}

function quickMenuDivider() {
  const divider = document.createElement("span");
  divider.className = "quick-menu-divider";
  divider.setAttribute("aria-hidden", "true");
  return divider;
}


function quickMenuDragGrip() {
  const grip =
    document.createElement(
      "button"
    );

  grip.type = "button";
  grip.className =
    "quick-menu-drag-grip";
  grip.dataset.quickMenuDrag =
    "true";
  grip.title =
    "Drag quick menu";
  grip.setAttribute(
    "aria-label",
    "Drag quick menu"
  );

  grip.innerHTML =
    "<span aria-hidden=\"true\">⠿</span>";

  return grip;
}

function clampSelectionQuickMenuPosition(
  left,
  top
) {
  const stageRect =
    stage.getBoundingClientRect();

  const menuRect =
    selectionQuickMenu
      .getBoundingClientRect();

  const padding = 8;

  return {
    left:
      Math.max(
        padding,
        Math.min(
          left,
          Math.max(
            padding,
            stageRect.width -
              menuRect.width -
              padding
          )
        )
      ),
    top:
      Math.max(
        padding,
        Math.min(
          top,
          Math.max(
            padding,
            stageRect.height -
              menuRect.height -
              padding
          )
        )
      )
  };
}

function applySelectionQuickMenuManualPosition() {
  if (
    !selectionQuickMenuManualPosition ||
    selectionQuickMenu.hidden
  ) {
    return false;
  }

  const clamped =
    clampSelectionQuickMenuPosition(
      selectionQuickMenuManualPosition.left,
      selectionQuickMenuManualPosition.top
    );

  selectionQuickMenuManualPosition =
    clamped;

  selectionQuickMenu.classList.add(
    "quick-menu-manual-position"
  );

  selectionQuickMenu.style.left =
    `${clamped.left}px`;

  selectionQuickMenu.style.top =
    `${clamped.top}px`;

  return true;
}

function beginSelectionQuickMenuDrag(
  event
) {
  const stageRect =
    stage.getBoundingClientRect();

  const menuRect =
    selectionQuickMenu
      .getBoundingClientRect();

  selectionQuickMenuManualPosition = {
    left:
      menuRect.left -
      stageRect.left,
    top:
      menuRect.top -
      stageRect.top
  };

  selectionQuickMenu.classList.add(
    "quick-menu-manual-position"
  );

  selectionQuickMenu.style.left =
    `${selectionQuickMenuManualPosition.left}px`;

  selectionQuickMenu.style.top =
    `${selectionQuickMenuManualPosition.top}px`;

  selectionQuickMenuDrag = {
    pointerId:
      event.pointerId,
    offsetX:
      event.clientX -
      menuRect.left,
    offsetY:
      event.clientY -
      menuRect.top
  };

  try {
    selectionQuickMenu
      .setPointerCapture(
        event.pointerId
      );
  } catch {}

  event.preventDefault();
  event.stopPropagation();
}

function updateSelectionQuickMenuDrag(
  event
) {
  if (
    !selectionQuickMenuDrag ||
    event.pointerId !==
      selectionQuickMenuDrag.pointerId
  ) {
    return false;
  }

  const stageRect =
    stage.getBoundingClientRect();

  selectionQuickMenuManualPosition =
    clampSelectionQuickMenuPosition(
      event.clientX -
        stageRect.left -
        selectionQuickMenuDrag.offsetX,
      event.clientY -
        stageRect.top -
        selectionQuickMenuDrag.offsetY
    );

  applySelectionQuickMenuManualPosition();

  event.preventDefault();
  event.stopPropagation();

  return true;
}

function endSelectionQuickMenuDrag(
  event
) {
  if (
    !selectionQuickMenuDrag ||
    event.pointerId !==
      selectionQuickMenuDrag.pointerId
  ) {
    return false;
  }

  try {
    if (
      selectionQuickMenu
        .hasPointerCapture(
          event.pointerId
        )
    ) {
      selectionQuickMenu
        .releasePointerCapture(
          event.pointerId
        );
    }
  } catch {}

  selectionQuickMenuDrag = null;

  event.preventDefault();
  event.stopPropagation();

  return true;
}


function positionSelectionQuickMenu() {
  if (
    selectionQuickMenu.hidden ||
    !selectedItems.length ||
    !["select", "vertex"].includes(activeTool)
  ) {
    return;
  }

  if (
    applySelectionQuickMenuManualPosition()
  ) {
    return;
  }

  selectionQuickMenu.classList.remove(
    "quick-menu-manual-position"
  );

  let bounds =
    selectionUnionCanvasBounds();

  let vertexAnchorPoint = null;

  if (
    activeTool === "vertex" &&
    selectedItems.length === 1 &&
    selected?.tagName === "path" &&
    Array.isArray(selected._anchors) &&
    selectedAnchorIndex !== null &&
    selected._anchors[selectedAnchorIndex]
  ) {
    const anchor =
      selected._anchors[
        selectedAnchorIndex
      ];

    vertexAnchorPoint =
      canvasPointFromLocal(
        selected,
        anchor.x,
        anchor.y
      );

    bounds = {
      x: vertexAnchorPoint.x,
      y: vertexAnchorPoint.y,
      width: 0,
      height: 0
    };
  }

  if (!bounds) {
    selectionQuickMenu.hidden = true;
    return;
  }

  const svgRect =
    svg.getBoundingClientRect();

  const viewBox =
    svg.viewBox.baseVal;

  const scaleX =
    svgRect.width / viewBox.width;

  const scaleY =
    svgRect.height / viewBox.height;

  const centerX =
    svgRect.left +
    (bounds.x + bounds.width / 2 - viewBox.x) *
      scaleX;

  const selectionTop =
    svgRect.top +
    (bounds.y - viewBox.y) *
      scaleY;

  const selectionBottom =
    svgRect.top +
    (bounds.y + bounds.height - viewBox.y) *
      scaleY;

  const menuRect =
    selectionQuickMenu.getBoundingClientRect();

  /*
   * Selection mode places the rotation handle above the object. Reserve
   * enough vertical room for both the stem and circular handle so the
   * contextual menu never sits on top of it.
   */
  const rotationClearance =
    activeTool === "vertex"
      ? 0
      : 34;

  const selectionGap =
    activeTool === "vertex"
      ? 14
      : 10;

  let left =
    centerX - menuRect.width / 2;

  let top =
    selectionTop -
    rotationClearance -
    selectionGap -
    menuRect.height;

  const stageRect =
    stage.getBoundingClientRect();

  const edgePadding = 8;

  left = Math.max(
    stageRect.left + edgePadding,
    Math.min(
      left,
      stageRect.right -
        menuRect.width -
        edgePadding
    )
  );

  const minimumTop =
    stageRect.top + edgePadding;

  if (top < minimumTop) {
    /*
     * If there isn't enough room above, move the menu below the selection
     * instead of overlapping the rotation control.
     */
    top =
      selectionBottom +
      selectionGap;
  }

  top = Math.min(
    top,
    stageRect.bottom -
      menuRect.height -
      edgePadding
  );

  selectionQuickMenu.style.left =
    `${left - stageRect.left}px`;

  selectionQuickMenu.style.top =
    `${top - stageRect.top}px`;
}

function selectionQuickMenuBlockedByOverlay() {
  const exportDialogOpen =
    typeof exportModal !== "undefined" &&
    exportModal &&
    !exportModal.classList.contains("hidden");

  const aboutDialogOpen =
    typeof aboutModal !== "undefined" &&
    aboutModal &&
    !aboutModal.classList.contains("hidden");

  const newDocumentDialogOpen =
    newDocumentModal &&
    !newDocumentModal.hidden;

  const polygonSidesDialogOpen =
    polygonSidesModal &&
    !polygonSidesModal.hidden;

  const helpGuideDialogOpen =
    helpGuideModal &&
    !helpGuideModal.hidden;

  const saveDialogOpen =
    saveProjectModal &&
    !saveProjectModal.hidden;

  const offsetDialogOpen =
    offsetPathModal &&
    !offsetPathModal.hidden;

  const colorDialogOpen =
    customColorPicker &&
    !customColorPicker.classList.contains("hidden");

  return (
    exportDialogOpen ||
    aboutDialogOpen ||
    newDocumentDialogOpen ||
    polygonSidesDialogOpen ||
    helpGuideDialogOpen ||
    saveDialogOpen ||
    offsetDialogOpen ||
    colorDialogOpen
  );
}

function pruneDisconnectedSelection() {
  selectedItems = selectedItems.filter(
    element =>
      element &&
      element.isConnected &&
      element.closest("#art") === art
  );

  if (
    selected &&
    (
      !selected.isConnected ||
      selected.closest("#art") !== art
    )
  ) {
    selected = null;
  }

  if (
    selected &&
    !selectedItems.includes(selected)
  ) {
    selectedItems.unshift(selected);
  }

  if (!selected && selectedItems.length) {
    selected = selectedItems[0];
  }

  if (!selectedItems.length) {
    selected = null;
  }
}


function vertexQuickMenuIcon(action) {
  const icons = {
    "vertex-constraint": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 17L17 5"></path>
        <path d="M9 17a8 8 0 0 1 8-8"></path>
      </svg>
    `,
    "vertex-add": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M12 5v14"></path>
        <circle cx="12" cy="12" r="3.5"></circle>
      </svg>
    `,
    "vertex-delete": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="5"></circle>
        <path d="M8.5 12h7"></path>
      </svg>
    `,
    "vertex-smooth": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 16c4-8 12-8 16 0"></path>
        <circle cx="12" cy="10" r="2.2"></circle>
        <path d="M7 10h3M14 10h3"></path>
      </svg>
    `,
    "vertex-corner": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 18 12 6l7 12"></path>
        <rect x="10" y="4" width="4" height="4"></rect>
      </svg>
    `,
    "vertex-break": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="2.3"></circle>
        <path d="M4 8h5M15 16h5"></path>
        <circle cx="4" cy="8" r="1.4"></circle>
        <circle cx="20" cy="16" r="1.4"></circle>
      </svg>
    `,
    "vertex-join": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="2.3"></circle>
        <path d="M4 12h6M14 12h6"></path>
        <circle cx="4" cy="12" r="1.4"></circle>
        <circle cx="20" cy="12" r="1.4"></circle>
      </svg>
    `,
    "vertex-scissors": `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="7" cy="8" r="2.5"></circle>
        <circle cx="7" cy="16" r="2.5"></circle>
        <path d="m9 9.5 10 6.5M9 14.5 19 8"></path>
      </svg>
    `
  };

  return icons[action] || "";
}

function vertexQuickMenuButton(action, title, options = {}) {
  const button =
    document.createElement("button");

  button.type = "button";
  button.className =
    "quick-menu-icon vertex-quick-menu-button";

  if (options.danger) {
    button.classList.add(
      "quick-menu-danger"
    );
  }

  button.title = title;
  button.setAttribute(
    "aria-label",
    title
  );

  button.dataset.quickAction =
    action;

  button.innerHTML =
    vertexQuickMenuIcon(
      action
    );

  return button;
}

function renderVertexQuickMenu() {
  const path =
    editableSelectedPath();

  const hasAnchor =
    Boolean(
      path &&
      selectedAnchorIndex !== null &&
      path._anchors[
        selectedAnchorIndex
      ]
    );

  if (!path || !hasAnchor) {
    selectionQuickMenu.hidden = true;
    return false;
  }

  selectionQuickMenu.append(
    quickMenuDragGrip(),
    quickMenuDivider(),
    vertexQuickMenuButton(
      "vertex-add",
      "Add anchor after selected point"
    ),
    vertexQuickMenuButton(
      "vertex-delete",
      "Delete selected anchor",
      { danger: true }
    ),
    quickMenuDivider(),
    vertexQuickMenuButton(
      "vertex-smooth",
      "Convert anchor to smooth"
    ),
    vertexQuickMenuButton(
      "vertex-corner",
      "Convert anchor to corner"
    ),
    vertexQuickMenuButton(
      "vertex-break",
      "Break handles"
    ),
    vertexQuickMenuButton(
      "vertex-join",
      "Join handles"
    ),
    quickMenuDivider(),
    vertexQuickMenuButton(
      "vertex-scissors",
      "Cut path at selected anchor"
    )
  );

  selectionQuickMenu.classList.add(
    "vertex-context-menu"
  );

  selectionQuickMenu.hidden = false;

  requestAnimationFrame(
    positionSelectionQuickMenu
  );

  return true;
}

function renderSelectionQuickMenu() {
  /*
   * Vertex Selection quick action: launch the unified CAD Constraint mode.
   * This is intentionally generated here so it follows the same positioning,
   * drag and visibility lifecycle as the rest of the context menu.
   */
  const addVertexConstraintQuickAction =
    () => {
      if (
        activeTool !== "vertex" ||
        !selectedItems.some(
          item =>
            item?.tagName ===
              "path"
        )
      ) {
        return;
      }

      selectionQuickMenu.append(
        quickMenuButton(
          "Constraint",
          "vertex-constraint",
          {
            title:
              "Create distance or angle constraint"
          }
        )
      );
    };


  pruneDisconnectedSelection();
  selectionQuickMenu.replaceChildren();

  addVertexConstraintQuickAction();


  selectionQuickMenu.classList.remove(
    "vertex-context-menu"
  );

  if (
    activeTextEdit ||
    !selectedItems.length ||
    !["select", "vertex"].includes(activeTool) ||
    shapeBuilderDrawing ||
    pendingShape ||
    selectionQuickMenuBlockedByOverlay()
  ) {
    selectionQuickMenu.hidden = true;
    return;
  }

  if (activeTool === "vertex") {
    renderVertexQuickMenu();
    return;
  }

  const multiple = selectedItems.length > 1;
  const single = multiple ? null : selectedItems[0];

  if (multiple) {
    selectionQuickMenu.append(
      quickMenuButton("Group", "group", {
        title: "Group selected objects (Ctrl/Cmd+G)"
      }),
      quickMenuDivider(),
      quickMenuButton("H", "align-h", {
        title: "Align horizontal centers",
        icon: true
      }),
      quickMenuButton("V", "align-v", {
        title: "Align vertical centers",
        icon: true
      })
    );
  } else if (
    single &&
    isRepeatGrid(
      single
    )
  ) {
    selectionQuickMenu.append(
      quickMenuButton(
        "Repeat",
        "repeat-grid-edit",
        {
          title:
            "Show live Repeat Grid controls"
        }
      ),
      quickMenuButton(
        "Expand",
        "convert-path",
        {
          title:
            "Expand Repeat Grid to independently editable paths"
        }
      )
    );
  } else if (
    single &&
    isArtBrushObject(
      single
    )
  ) {
    selectionQuickMenu.append(
      quickMenuButton(
        "Brush",
        "art-brush-edit",
        {
          title:
            "Edit Vector Art Brush"
        }
      )
    );
  } else if (
    single &&
    isThreeDExtrude(
      single
    )
  ) {
    selectionQuickMenu.append(
      quickMenuButton(
        "3D",
        "three-d-edit",
        {
          title:
            "Show 3D Extrude controls"
        }
      )
    );
  } else if (
    single &&
    isPathRepeat(
      single
    )
  ) {
    selectionQuickMenu.append(
      quickMenuButton(
        "Path Repeat",
        "path-repeat-edit",
        {
          title:
            "Show Repeat Along Path controls"
        }
      )
    );
  } else if (
    single &&
    isRadialRepeat(
      single
    )
  ) {
    selectionQuickMenu.append(
      quickMenuButton(
        "Radial",
        "radial-repeat-edit",
        {
          title:
            "Show live Radial Repeat controls"
        }
      )
    );
  } else if (single && isGroup(single)) {
    selectionQuickMenu.append(
      quickMenuButton("Ungroup", "ungroup", {
        title: "Ungroup selected object"
      })
    );
  } else if (single) {
    if (
      !isRasterImageElement(
        single
      )
    ) {
      selectionQuickMenu.append(
        quickMenuButton(
          "Repeat",
          "repeat-grid",
          {
            title:
              "Create Repeat Grid"
          }
        ),
        quickMenuButton(
          "Radial",
          "radial-repeat",
          {
            title:
              "Create Radial Repeat"
          }
        )
      );
    }
    if (
      isRasterImageElement(
        single
      )
    ) {
      if (
        imageCropTarget ===
          single
      ) {
        selectionQuickMenu.append(
          quickMenuButton(
            "Done",
            "crop-image-done",
            {
              title:
                "Apply crop bounds"
            }
          ),
          quickMenuButton(
            "Reset",
            "crop-image-reset",
            {
              title:
                "Restore full image"
            }
          ),
          quickMenuButton(
            "Cancel",
            "crop-image-cancel",
            {
              title:
                "Cancel crop changes"
            }
          )
        );
      } else {
        selectionQuickMenu.append(
          quickMenuButton(
            "Crop",
            "crop-image",
            {
              title:
                "Crop imported image"
            }
          )
        );
      }
    }

    if (isTextElement(single)) {
      selectionQuickMenu.append(
        quickMenuButton("Edit", "edit-text", { title: "Edit text" }),
        quickMenuButton("Outline", "outline-text", { title: "Convert text to outlines" })
      );
    } else if (
      single.tagName !== "path" &&
      !isRasterImageElement(
        single
      )
    ) {
      selectionQuickMenu.append(
        quickMenuButton("Path", "convert-path", {
          title: "Convert shape to editable path"
        })
      );
    }

    selectionQuickMenu.append(
      quickMenuButton(
        "Flip H",
        "mirror-horizontal",
        {
          title:
            "Mirror horizontally"
        }
      ),
      quickMenuButton(
        "Flip V",
        "mirror-vertical",
        {
          title:
            "Mirror vertically"
        }
      )
    );

    if (
      !isTextElement(single) &&
      !isRasterImageElement(single) &&
      isOffsetPathEligible(single)
    ) {
      selectionQuickMenu.append(
        quickMenuButton("Offset", "offset-path", {
          title: "Create Offset Path"
        })
      );
    }
  }

  if (selectionQuickMenu.childNodes.length) {
    selectionQuickMenu.appendChild(
      quickMenuDivider()
    );
  }

  selectionQuickMenu.append(
    quickMenuButton("⧉", "duplicate", {
      title: "Duplicate",
      icon: true
    }),
    quickMenuButton("⌫", "delete", {
      title: "Delete",
      icon: true,
      danger: true
    })
  );

  selectionQuickMenu.prepend(
    quickMenuDivider()
  );

  selectionQuickMenu.prepend(
    quickMenuDragGrip()
  );

  selectionQuickMenu.hidden = false;

  requestAnimationFrame(
    positionSelectionQuickMenu
  );
}

function runSelectionQuickAction(action) {
  if (action === "duplicate") {
    duplicateSelected();
  } else if (action === "delete") {
    deleteSelected();
  } else if (action === "group") {
    groupSelected();
  } else if (action === "ungroup") {
    ungroupSelected();
  } else if (action === "convert-path") {
    convertSelectedToPath();
  } else if (action === "repeat-grid") {
    createRepeatGridFromSelected();
    syncRepeatGridPanel();
  } else if (action === "repeat-grid-edit") {
    syncRepeatGridPanel();
  } else if (action === "radial-repeat") {
    createRadialRepeatFromSelected();
    syncRadialRepeatPanel();
  } else if (action === "radial-repeat-edit") {
    radialRepeatPanelRequested = true;
    syncRadialRepeatPanel();
    drawSelection();
  } else if (action === "path-repeat-edit") {
    pathRepeatPanelRequested = true;
    syncPathRepeatPanel();
    drawSelection();
  } else if (action === "art-brush-edit") {
    artBrushPanelRequested =
      true;
    syncArtBrushPanel();
    drawSelection();
  } else if (action === "three-d-edit") {
    threeDPanelRequested = true;
    threeDSelectedFace =
      threeDSelectedFace ||
      "front";

    syncThreeDPanel();

    syncAppearanceControlsToThreeDFace(
      selectedThreeDExtrude(),
      threeDSelectedFace
    );

    drawSelection();
  } else if (action === "edit-text") {
    if (isTextElement(selected)) beginTextEditing(selected);
  } else if (action === "outline-text") {
    convertSelectedTextToOutlines();
  } else if (action === "offset-path") {
    openOffsetPathModal();
  } else if (action === "crop-image") {
    beginImageCrop();
  } else if (
    action ===
      "crop-image-done"
  ) {
    commitImageCrop();
  } else if (
    action ===
      "crop-image-reset"
  ) {
    resetImageCrop();
  } else if (
    action ===
      "crop-image-cancel"
  ) {
    cancelImageCrop();
  } else if (action === "align-h") {
    alignSelectedObjects("hcenter");
  } else if (action === "align-v") {
    alignSelectedObjects("vcenter");
  } else if (
    action === "mirror-horizontal" ||
    action === "mirror-vertical"
  ) {
    runAdvancedTransformAction(
      action
    );
  } else if (action === "vertex-constraint") {
    geometryConstraintsPanelRequested =
      true;

    constraintMakerType =
      "auto";

    syncGeometryConstraintsPanel();
    positionGeometryConstraintsPanel();
    beginConstraintMaker();

    selectionQuickMenu.hidden =
      true;

    return;
  }

  if (action === "vertex-add") {
    addAnchorPointToSelectedPath();
  } else if (action === "vertex-delete") {
    deleteSelectedAnchorPoint();
  } else if (action === "vertex-smooth") {
    smoothSelectedAnchor();
  } else if (action === "vertex-corner") {
    cornerSelectedAnchor();
  } else if (action === "vertex-break") {
    breakSelectedAnchorHandles();
  } else if (action === "vertex-join") {
    joinSelectedAnchorHandles();
  } else if (action === "vertex-scissors") {
    cutSelectedPathAtAnchor();
  }

  renderSelectionQuickMenu();
}

selectionQuickMenu.addEventListener(
  "pointerdown",
  event => {
    const grip =
      event.target.closest(
        "[data-quick-menu-drag='true']"
      );

    if (grip) {
      beginSelectionQuickMenuDrag(
        event
      );
      return;
    }

    event.stopPropagation();
  }
);

selectionQuickMenu.addEventListener(
  "pointermove",
  event => {
    updateSelectionQuickMenuDrag(
      event
    );
  }
);

selectionQuickMenu.addEventListener(
  "pointerup",
  event => {
    endSelectionQuickMenuDrag(
      event
    );
  }
);

selectionQuickMenu.addEventListener(
  "pointercancel",
  event => {
    endSelectionQuickMenuDrag(
      event
    );
  }
);

selectionQuickMenu.addEventListener(
  "click",
  event => {
    const button =
      event.target.closest("[data-quick-action]");

    if (!button) return;

    event.preventDefault();
    event.stopPropagation();

    runSelectionQuickAction(
      button.dataset.quickAction
    );
  }
);


function drawSelectedCenterMoveHandle(
  element
) {
  if (
    !element ||
    !["select", "vertex"].includes(activeTool) ||
    selectedItems.length !== 1 ||
    selected !== element
  ) {
    return;
  }

  const box =
    editableLocalBounds(
      element
    );

  const center =
    canvasPointFromLocal(
      element,
      box.x +
        box.width / 2,
      box.y +
        box.height / 2
    );

  selectionOverlay.appendChild(
    svgEl(
      "circle",
      {
        cx: center.x,
        cy: center.y,
        r: 7,
        class:
          "selected-center-move-handle",
        "data-handle":
          "center-move",
        "aria-label":
          "Move selected object"
      }
    )
  );

  selectionOverlay.appendChild(
    svgEl(
      "circle",
      {
        cx: center.x,
        cy: center.y,
        r: 2,
        class:
          "selected-center-move-dot",
        "pointer-events":
          "none"
      }
    )
  );
}

function beginCenterMoveDrag(
  point
) {
  if (
    !selected ||
    !selectedItems.length
  ) {
    return false;
  }

  dragging = true;

  dragOffset = {
    x: point.x,
    y: point.y,
    originals:
      selectedItems.map(
        element => {
          const t =
            getTranslation(
              element
            );

          return {
            element,
            tx: t.x,
            ty: t.y
          };
        }
      )
  };

  return true;
}





function activePathRepeatForPanel() {
  return (
    selectedPathRepeat() ||
    pathRepeatShapeEdit?.repeat ||
    null
  );
}

function syncPathRepeatSourceFromProxy() {
  const state =
    pathRepeatShapeEdit;

  if (
    !state ||
    !state.repeat?.isConnected ||
    !state.proxy?.isConnected ||
    pathRepeatShapeEditSyncing
  ) {
    return;
  }

  pathRepeatShapeEditSyncing =
    true;

  try {
    const serialized =
      serializeElementForProject(
        state.proxy
      );

    /*
     * The proxy is only an editor surface. Strip its temporary identity
     * before storing it as the live repeat source.
     */
    if (
      serialized?.dataset
    ) {
      delete serialized.dataset
        .pathRepeatSourceProxy;
    }

    state.repeat.dataset.pathRepeatSource =
      JSON.stringify(
        serialized
      );

    renderPathRepeat(
      state.repeat
    );

    renderLayers();
  } finally {
    pathRepeatShapeEditSyncing =
      false;
  }
}

function beginPathRepeatShapeEdit() {
  const repeat =
    activePathRepeatForPanel();

  if (!repeat) return false;

  if (pathRepeatShapeEdit) {
    return true;
  }

  const proxy =
    pathRepeatSourceElement(
      repeat
    );

  if (!proxy) return false;

  pathRepeatGuideEdit =
    false;

  pathRepeatGuideDrag =
    null;

  proxy.dataset.object =
    "true";

  proxy.dataset.pathRepeatSourceProxy =
    "true";

  proxy.dataset.name =
    `${repeat.dataset.name || "Path Repeat"} Source`;

  /*
   * Keep the proxy where the stored source geometry lives, then let all
   * existing selection/vertex/transform/appearance tools edit it normally.
   */
  art.appendChild(
    proxy
  );

  const observer =
    new MutationObserver(
      () => {
        syncPathRepeatSourceFromProxy();
      }
    );

  observer.observe(
    proxy,
    {
      attributes: true,
      childList: true,
      subtree: true
    }
  );

  pathRepeatShapeEdit = {
    repeat,
    proxy,
    observer
  };

  setSelection(
    [proxy],
    proxy
  );

  pathRepeatPanelRequested =
    true;

  syncPathRepeatPanel();
  drawSelection();

  toolStatus.textContent =
    "Repeat Along Path: edit the source shape; copies update live";

  return true;
}

function endPathRepeatShapeEdit(
  options = {}
) {
  const state =
    pathRepeatShapeEdit;

  if (!state) {
    return false;
  }

  syncPathRepeatSourceFromProxy();

  state.observer?.disconnect();

  const repeat =
    state.repeat;

  state.proxy?.remove();

  pathRepeatShapeEdit =
    null;

  if (
    options.selectRepeat !== false &&
    repeat?.isConnected
  ) {
    setSelection(
      [repeat],
      repeat
    );
  }

  if (
    options.keepPanel !== false
  ) {
    pathRepeatPanelRequested =
      true;
  }

  syncPathRepeatPanel();
  drawSelection();

  return true;
}

function pathRepeatGuideForEditing(
  repeat
) {
  const guide =
    pathRepeatGuideElement(
      repeat
    );

  if (!guide) return null;

  if (guide.tagName === "path") {
    normalizePathForEditing(
      guide
    );
  }

  return guide;
}

function pathRepeatGuideLocalToCanvas(
  repeat,
  guide,
  point
) {
  const guidePoint =
    canvasPointFromLocal(
      guide,
      point.x,
      point.y
    );

  return canvasPointFromLocal(
    repeat,
    guidePoint.x,
    guidePoint.y
  );
}

function pathRepeatCanvasToGuideLocal(
  repeat,
  guide,
  point
) {
  const repeatLocal =
    localPointFromCanvas(
      repeat,
      point
    );

  return localPointFromCanvas(
    guide,
    repeatLocal
  );
}

function persistPathRepeatGuide(
  repeat,
  guide
) {
  repeat.dataset.pathRepeatGuide =
    JSON.stringify(
      serializeElementForProject(
        guide
      )
    );

  renderPathRepeat(
    repeat
  );
}

function drawPathRepeatGuideEditHandles(
  repeat
) {
  if (
    !pathRepeatGuideEdit ||
    !pathRepeatPanelRequested
  ) {
    return;
  }

  const guide =
    pathRepeatGuideForEditing(
      repeat
    );

  if (!guide) return;

  if (guide.tagName === "line") {
    const points = [
      {
        x:
          Number(
            guide.getAttribute("x1")
          ),
        y:
          Number(
            guide.getAttribute("y1")
          ),
        key: "start"
      },
      {
        x:
          Number(
            guide.getAttribute("x2")
          ),
        y:
          Number(
            guide.getAttribute("y2")
          ),
        key: "end"
      }
    ];

    points.forEach(
      point => {
        const canvas =
          pathRepeatGuideLocalToCanvas(
            repeat,
            guide,
            point
          );

        selectionOverlay.appendChild(
          svgEl(
            "rect",
            {
              x:
                canvas.x -
                4.5 /
                  Math.max(
                    zoom,
                    0.05
                  ),
              y:
                canvas.y -
                4.5 /
                  Math.max(
                    zoom,
                    0.05
                  ),
              width:
                9 /
                Math.max(
                  zoom,
                  0.05
                ),
              height:
                9 /
                Math.max(
                  zoom,
                  0.05
                ),
              class:
                "anchor-handle path-repeat-guide-anchor",
              "data-path-repeat-line-point":
                point.key
            }
          )
        );
      }
    );

    return;
  }

  const anchors =
    guide._anchors || [];

  anchors.forEach(
    (a, index) => {
      const anchorCanvas =
        pathRepeatGuideLocalToCanvas(
          repeat,
          guide,
          a
        );

      [
        ["in", a.inX, a.inY],
        ["out", a.outX, a.outY]
      ].forEach(
        ([side, x, y]) => {
          if (
            Math.hypot(
              x - a.x,
              y - a.y
            ) < 0.5
          ) {
            return;
          }

          const controlCanvas =
            pathRepeatGuideLocalToCanvas(
              repeat,
              guide,
              { x, y }
            );

          selectionOverlay.appendChild(
            svgEl(
              "line",
              {
                x1:
                  anchorCanvas.x,
                y1:
                  anchorCanvas.y,
                x2:
                  controlCanvas.x,
                y2:
                  controlCanvas.y,
                class:
                  "control-line path-repeat-guide-control-line",
                "pointer-events":
                  "none"
              }
            )
          );

          selectionOverlay.appendChild(
            svgEl(
              "circle",
              {
                cx:
                  controlCanvas.x,
                cy:
                  controlCanvas.y,
                r:
                  4 /
                  Math.max(
                    zoom,
                    0.05
                  ),
                class:
                  "control-handle path-repeat-guide-control",
                "data-path-repeat-control-index":
                  String(index),
                "data-path-repeat-control-side":
                  side
              }
            )
          );
        }
      );
    }
  );

  anchors.forEach(
    (a, index) => {
      const canvas =
        pathRepeatGuideLocalToCanvas(
          repeat,
          guide,
          a
        );

      selectionOverlay.appendChild(
        svgEl(
          "rect",
          {
            x:
              canvas.x -
              4.5 /
                Math.max(
                  zoom,
                  0.05
                ),
            y:
              canvas.y -
              4.5 /
                Math.max(
                  zoom,
                  0.05
                ),
            width:
              9 /
              Math.max(
                zoom,
                0.05
              ),
            height:
              9 /
              Math.max(
                zoom,
                0.05
              ),
            class:
              "anchor-handle path-repeat-guide-anchor",
            "data-path-repeat-anchor-index":
              String(index)
          }
        )
      );
    }
  );
}

function drawPathRepeatGuideOverlay(
  repeat
) {
  if (
    !repeat ||
    !isPathRepeat(repeat) ||
    !pathRepeatPanelRequested
  ) {
    return;
  }

  const guide =
    pathRepeatGuideElement(
      repeat
    );

  if (!guide) return;

  /*
   * Use a fresh guide element with the repeat group's transform folded
   * into it, then draw it in the selection overlay so it remains visible
   * while the live path-repeat source inside the group stays hidden.
   */
  const overlayGuide =
    guide.cloneNode(
      true
    );

  overlayGuide.removeAttribute(
    "data-object"
  );

  overlayGuide.removeAttribute(
    "fill"
  );

  overlayGuide.setAttribute(
    "fill",
    "none"
  );

  overlayGuide.setAttribute(
    "stroke",
    "currentColor"
  );

  overlayGuide.setAttribute(
    "stroke-width",
    String(
      1.25 /
      Math.max(
        zoom,
        0.05
      )
    )
  );

  overlayGuide.setAttribute(
    "stroke-dasharray",
    `${6 / Math.max(zoom, 0.05)} ${5 / Math.max(zoom, 0.05)}`
  );

  overlayGuide.setAttribute(
    "vector-effect",
    "non-scaling-stroke"
  );

  overlayGuide.setAttribute(
    "pointer-events",
    "none"
  );

  overlayGuide.classList.add(
    "path-repeat-guide-overlay"
  );

  /*
   * Apply the guide's own transform first, then the live repeat group's
   * transform around it by nesting them.
   */
  const wrapper =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  const repeatTransform =
    repeat.getAttribute(
      "transform"
    );

  if (repeatTransform) {
    wrapper.setAttribute(
      "transform",
      repeatTransform
    );
  }

  wrapper.classList.add(
    "path-repeat-guide-overlay-wrapper"
  );

  wrapper.setAttribute(
    "pointer-events",
    "none"
  );

  wrapper.appendChild(
    overlayGuide
  );

  selectionOverlay.appendChild(
    wrapper
  );
}


function drawThreeDVolumeCenterOverlay(
  repeat
) {
  if (
    !repeat ||
    !isThreeDExtrude(repeat) ||
    !threeDPanelRequested
  ) {
    return;
  }

  const settings =
    normalizeThreeDSettings(
      threeDSettings(repeat) || {}
    );

  if (
    !Number.isFinite(
      settings.pivotX
    ) ||
    !Number.isFinite(
      settings.pivotY
    )
  ) {
    return;
  }

  /*
   * The marker is tied directly to the stored page-space pivot.
   * Rotate X/Y/Z never changes these coordinates.
   */
  const canvas =
    canvasPointFromLocal(
      repeat,
      settings.pivotX +
        settings.moveX,
      settings.pivotY +
        settings.moveY
    );

  const size =
    8 /
    Math.max(
      zoom,
      0.05
    );

  selectionOverlay.appendChild(
    svgEl(
      "circle",
      {
        cx:
          canvas.x,
        cy:
          canvas.y,
        r:
          5 /
          Math.max(
            zoom,
            0.05
          ),
        class:
          "three-d-volume-center",
        "pointer-events":
          "none"
      }
    )
  );

  selectionOverlay.appendChild(
    svgEl(
      "line",
      {
        x1:
          canvas.x -
          size,
        y1:
          canvas.y,
        x2:
          canvas.x +
          size,
        y2:
          canvas.y,
        class:
          "three-d-volume-center-cross",
        "pointer-events":
          "none"
      }
    )
  );

  selectionOverlay.appendChild(
    svgEl(
      "line",
      {
        x1:
          canvas.x,
        y1:
          canvas.y -
          size,
        x2:
          canvas.x,
        y2:
          canvas.y +
          size,
        class:
          "three-d-volume-center-cross",
        "pointer-events":
          "none"
      }
    )
  );
}



function drawThreeDFaceLabels(
  repeat
) {
  if (
    !repeat ||
    !isThreeDExtrude(repeat) ||
    !threeDPanelRequested
  ) {
    return;
  }

  const faces =
    [
      ...repeat.querySelectorAll(
        "[data-three-d-face]"
      )
    ];

  const groups =
    new Map();

  faces.forEach(
    face => {
      const type =
        face.dataset.threeDFace;

      if (!type) return;

      const box =
        face.getBBox();

      const localCenter = {
        x:
          box.x +
          box.width / 2,
        y:
          box.y +
          box.height / 2
      };

      const canvasCenter =
        canvasPointFromLocal(
          repeat,
          localCenter.x,
          localCenter.y
        );

      const depth =
        Number(
          face.dataset.threeDDepth
        );

      if (
        !groups.has(type) ||
        depth <
          groups.get(type).depth
      ) {
        groups.set(
          type,
          {
            depth,
            point:
              canvasCenter
          }
        );
      }
    }
  );

  const labelText = {
    front: "Front",
    back: "Back",
    left: "Left",
    right: "Right",
    top: "Top",
    bottom: "Bottom"
  };

  groups.forEach(
    (entry, type) => {
      const group =
        svgEl(
          "g",
          {
            class:
              `three-d-face-label${
                threeDSelectedFace === type
                  ? " selected"
                  : ""
              }`,
            "pointer-events":
              "none"
          }
        );

      const text =
        svgEl(
          "text",
          {
            x:
              entry.point.x,
            y:
              entry.point.y,
            "text-anchor":
              "middle",
            "dominant-baseline":
              "middle",
            class:
              "three-d-face-label-text"
          }
        );

      text.textContent =
        labelText[type] ||
        type;

      group.appendChild(
        text
      );

      selectionOverlay.appendChild(
        group
      );
    }
  );
}


function seamSolidFill(element) {
  const fill =
    element?.getAttribute(
      "fill"
    );

  if (
    !fill ||
    fill === "none" ||
    fill === "transparent" ||
    /^url\(/i.test(fill)
  ) {
    return null;
  }

  const opacity =
    Number(
      element.getAttribute(
        "fill-opacity"
      ) ??
      1
    );

  if (
    !Number.isFinite(opacity) ||
    opacity <= 0
  ) {
    return null;
  }

  return {
    fill,
    opacity
  };
}

function seamPathStraightSegments(path) {
  if (
    path?.tagName !== "path"
  ) {
    return [];
  }

  normalizePathForEditing(path);

  if (
    !Array.isArray(path._anchors) ||
    path._anchors.length < 2
  ) {
    return [];
  }

  const segments = [];
  const count = path._anchors.length;
  const edgeCount =
    path.dataset.closed === "true"
      ? count
      : count - 1;

  for (
    let i = 0;
    i < edgeCount;
    i += 1
  ) {
    const j =
      (i + 1) %
      count;

    const a =
      path._anchors[i];

    const b =
      path._anchors[j];

    const straight =
      Math.hypot(
        a.outX - a.x,
        a.outY - a.y
      ) < 1e-7 &&
      Math.hypot(
        b.inX - b.x,
        b.inY - b.y
      ) < 1e-7;

    if (!straight) {
      continue;
    }

    segments.push({
      a:
        canvasPointFromLocal(
          path,
          a.x,
          a.y
        ),
      b:
        canvasPointFromLocal(
          path,
          b.x,
          b.y
        )
    });
  }

  return segments;
}

function seamPointsEqual(
  a,
  b,
  epsilon =
    1e-5
) {
  return Boolean(
    a &&
    b &&
    Math.abs(a.x - b.x) <= epsilon &&
    Math.abs(a.y - b.y) <= epsilon
  );
}

function seamSegmentsEqual(
  first,
  second
) {
  return (
    (
      seamPointsEqual(
        first.a,
        second.a
      ) &&
      seamPointsEqual(
        first.b,
        second.b
      )
    ) ||
    (
      seamPointsEqual(
        first.a,
        second.b
      ) &&
      seamPointsEqual(
        first.b,
        second.a
      )
    )
  );
}

function renderFillSeamUnderlayPassive() {
  if (
    !fillSeamUnderlay
  ) {
    return;
  }

  fillSeamUnderlay.replaceChildren();

  const entries =
    [
      ...art.querySelectorAll(
        ":scope > path[data-object='true']"
      )
    ]
      .map(
        path => ({
          path,
          fill:
            seamSolidFill(
              path
            ),
          segments:
            seamPathStraightSegments(
              path
            )
        })
      )
      .filter(
        entry =>
          entry.fill &&
          entry.segments.length
      );

  for (
    let i = 0;
    i < entries.length;
    i += 1
  ) {
    for (
      let j = i + 1;
      j < entries.length;
      j += 1
    ) {
      const first =
        entries[i];

      const second =
        entries[j];

      if (
        first.fill.fill !==
          second.fill.fill ||
        Math.abs(
          first.fill.opacity -
          second.fill.opacity
        ) >
          1e-6
      ) {
        continue;
      }

      first.segments.forEach(
        segment => {
          const shared =
            second.segments.some(
              other =>
                seamSegmentsEqual(
                  segment,
                  other
                )
            );

          if (!shared) {
            return;
          }

          fillSeamUnderlay.appendChild(
            svgEl(
              "line",
              {
                x1:
                  segment.a.x,
                y1:
                  segment.a.y,
                x2:
                  segment.b.x,
                y2:
                  segment.b.y,
                stroke:
                  first.fill.fill,
                "stroke-opacity":
                  first.fill.opacity,
                "stroke-width":
                  1,
                "stroke-linecap":
                  "square",
                "vector-effect":
                  "non-scaling-stroke",
                "pointer-events":
                  "none",
                class:
                  "fill-seam-underlay-line"
              }
            )
          );
        }
      );
    }
  }
}

function drawSelection() {
  refreshAllStrokeProfiles();
  updatePathfinderControls();
  updatePathEditingControls();
  updateTransformPanel();
  selectionOverlay.innerHTML = "";

  /*
   * A provisional two-click shape should never get transform handles.
   * Those handles live in the selection overlay and can sit above the
   * artwork, intercepting the second click that is meant to commit it.
   * Keep normal Selection behavior completely unchanged once creation ends.
   */
  if (pendingShape) {
    selectionQuickMenu.replaceChildren();
    selectionQuickMenu.hidden = true;
    return;
  }

  renderSelectionQuickMenu();

  if (
    selected &&
    selected.tagName === "path" &&
    Array.isArray(selected._anchors)
  ) {
    drawPathGeometryConstraints(selected);
  }

  drawDocumentGeometryConstraints();
  drawSelectedPathsVertexHandles();
  drawConstraintMakerAutoFirstEdge();
  drawConstraintMakerPreview();
  drawConstraintMakerPlacementPreview();
  drawConstraintMakerAnglePreview();

  if (
    !constraintValuePopup.hidden
  ) {
    requestAnimationFrame(
      positionConstraintValuePopup
    );
  }

  if (
    selectedThreeDExtrude() &&
    threeDPanelRequested
  ) {
    drawThreeDVolumeCenterOverlay(
      selectedThreeDExtrude()
    );

    drawThreeDFaceLabels(
      selectedThreeDExtrude()
    );
  }

  if (
    selectedPathRepeat() &&
    pathRepeatPanelRequested
  ) {
    drawPathRepeatGuideOverlay(
      selectedPathRepeat()
    );

    drawPathRepeatGuideEditHandles(
      selectedPathRepeat()
    );
  }

  if (
    selectedRadialRepeat() &&
    isRadialRepeatEditingActive(
      selectedRadialRepeat()
    )
  ) {
    const repeat =
      selectedRadialRepeat();

    const settings =
      normalizeRadialRepeatSettings(
        radialRepeatSettings(repeat) || {}
      );

    const radialCenterCanvas =
      canvasPointFromLocal(
        repeat,
        settings.centerX,
        settings.centerY
      );

    selectionOverlay.appendChild(
      svgEl(
        "line",
        {
          x1: radialCenterCanvas.x - 10 / Math.max(zoom, 0.3),
          y1: radialCenterCanvas.y,
          x2: radialCenterCanvas.x + 10 / Math.max(zoom, 0.3),
          y2: radialCenterCanvas.y,
          class: "radial-repeat-center-cross",
          "pointer-events": "none"
        }
      )
    );

    selectionOverlay.appendChild(
      svgEl(
        "line",
        {
          x1: radialCenterCanvas.x,
          y1: radialCenterCanvas.y - 10 / Math.max(zoom, 0.3),
          x2: radialCenterCanvas.x,
          y2: radialCenterCanvas.y + 10 / Math.max(zoom, 0.3),
          class: "radial-repeat-center-cross",
          "pointer-events": "none"
        }
      )
    );

    selectionOverlay.appendChild(
      svgEl(
        "circle",
        {
          cx: radialCenterCanvas.x,
          cy: radialCenterCanvas.y,
          r: 11 / Math.max(zoom, 0.3),
          class: "radial-repeat-center-ring",
          "pointer-events": "none"
        }
      )
    );

    selectionOverlay.appendChild(
      svgEl(
        "circle",
        {
          cx: radialCenterCanvas.x,
          cy: radialCenterCanvas.y,
          r: 5.5 / Math.max(zoom, 0.3),
          class: "radial-repeat-center-handle",
          "data-radial-repeat-center": "true",
          "pointer-events": "all"
        }
      )
    );
  }

  if (activeTextEdit) return;
  if (!selectedItems.length) return;

  if (selectedItems.length > 1) {
    drawMultiSelectionOutlines();
    return;
  }

  if (!selected || !selected.isConnected) return;

  if (
    imageCropTarget ===
      selected &&
    imageCropDraft &&
    activeTool ===
      "select"
  ) {
    drawImageCropControls(
      selected
    );
    return;
  }

  drawSelectionSilhouette(selected, true);

  if (isGroup(selected) && activeTool === "vertex") {
    return;
  }

  /*
   * While constructing a Bézier path, expose the same anchor/tangent
   * geometry used by Direct Selection. This keeps direction handles visible
   * live while the current anchor is click-dragged.
   */
  if (
    activeTool === "pen" &&
    selected === activePath &&
    selected.tagName === "path" &&
    selected._anchors
  ) {
    drawPathHandles();
    return;
  }

  if (activeTool === "vertex") {
    /*
     * Direct/Vertex Selection exposes only editable geometry. It deliberately
     * hides object transform handles so vertex edits cannot be confused with
     * scaling or rotation.
     */
    if (selected.tagName === "path" && selected._anchors) {
      drawPathHandles();
      return;
    }

    if (selected.tagName === "line") {
      const p1 = canvasPointFromLocal(
        selected,
        Number(selected.getAttribute("x1")),
        Number(selected.getAttribute("y1"))
      );

      const p2 = canvasPointFromLocal(
        selected,
        Number(selected.getAttribute("x2")),
        Number(selected.getAttribute("y2"))
      );

      addHandle(p1.x, p1.y, "line-start", "handle-nw");
      addHandle(p2.x, p2.y, "line-end", "handle-se");
      return;
    }

    if (isCornerEditableRectangle(selected)) {
      drawRectangleCornerControls();
      drawPrimitiveVertexHandles(selected);
      return;
    }

    if (isCornerEditablePolygon(selected)) {
      drawPolygonCornerControls();
      drawPrimitiveVertexHandles(selected);
      return;
    }

    if (selected.tagName === "ellipse") {
      drawPrimitiveVertexHandles(selected);
      return;
    }

    /*
     * Other primitives without a meaningful direct vertex model expose no
     * anchors until converted to a path.
     */
    return;
  }

  if (selected.tagName === "line") {
    const p1 = canvasPointFromLocal(
      selected,
      Number(selected.getAttribute("x1")),
      Number(selected.getAttribute("y1"))
    );

    const p2 = canvasPointFromLocal(
      selected,
      Number(selected.getAttribute("x2")),
      Number(selected.getAttribute("y2"))
    );

    addHandle(p1.x, p1.y, "line-start", "handle-nw");
    addHandle(p2.x, p2.y, "line-end", "handle-se");
    drawRotationHandleForSelected();
    drawSelectedCenterMoveHandle(
      selected
    );
    return;
  }

  const box =
    editableLocalBounds(
      selected
    );

  const nw = canvasPointFromLocal(selected, box.x, box.y);
  const ne = canvasPointFromLocal(selected, box.x + box.width, box.y);
  const se = canvasPointFromLocal(
    selected,
    box.x + box.width,
    box.y + box.height
  );
  const sw = canvasPointFromLocal(selected, box.x, box.y + box.height);

  const n = {
    x: (nw.x + ne.x) / 2,
    y: (nw.y + ne.y) / 2
  };
  const e = {
    x: (ne.x + se.x) / 2,
    y: (ne.y + se.y) / 2
  };
  const s = {
    x: (sw.x + se.x) / 2,
    y: (sw.y + se.y) / 2
  };
  const w = {
    x: (nw.x + sw.x) / 2,
    y: (nw.y + sw.y) / 2
  };
  const center = {
    x: (nw.x + se.x) / 2,
    y: (nw.y + se.y) / 2
  };

  if (
    selected.tagName === "rect" ||
    selected.dataset.roundedRect === "true"
  ) {
    selectionOverlay.appendChild(svgEl("polygon", {
      points: `${nw.x},${nw.y} ${ne.x},${ne.y} ${se.x},${se.y} ${sw.x},${sw.y}`,
      class: "selection-outline rectangle-selection-outline"
    }));
  }

  [
    [nw.x, nw.y, "nw", "handle-nw"],
    [n.x, n.y, "n", "handle-n"],
    [ne.x, ne.y, "ne", "handle-ne"],
    [e.x, e.y, "e", "handle-e"],
    [se.x, se.y, "se", "handle-se"],
    [s.x, s.y, "s", "handle-s"],
    [sw.x, sw.y, "sw", "handle-sw"],
    [w.x, w.y, "w", "handle-w"]
  ].forEach(args => addHandle(...args));

  addRotationHandle(center, n);
  drawSelectedCenterMoveHandle(
    selected
  );


  requestAnimationFrame(
    renderFillSeamUnderlayPassive
  );
}



function syncOwnerPathAnchorMirror(
  ownerPath,
  preferredIndex =
    null
) {
  if (
    !ownerPath ||
    ownerPath.tagName !==
      "path"
  ) {
    return;
  }

  selected =
    ownerPath;

  const ownerPathId =
    ensurePathConstraintId(
      ownerPath
    );

  const ownerIndices =
    selectedVertexRefsPruned()
      .filter(
        ref =>
          ref.pathId ===
            ownerPathId
      )
      .map(
        ref =>
          ref.anchor
      );

  selectedAnchorIndices =
    new Set(
      ownerIndices
    );

  selectedAnchorIndex =
    Number.isInteger(
      preferredIndex
    )
      ? preferredIndex
      : (
          ownerIndices.at(-1) ??
          null
        );
}

function notifyConstraintMakerFromVertexRefs() {
  if (
    geometryConstraintsPanelRequested &&
    selectedConstraintVertexRefs()
      .length === 2
  ) {
    constraintMakerSelectionFromCurrentVertexSelection();
  }
}

function beginMultiPathVertexDrag(
  ownerPath,
  anchorIndex,
  point
) {
  if (
    !ownerPath ||
    ownerPath.tagName !==
      "path" ||
    !ownerPath._anchors?.[
      anchorIndex
    ]
  ) {
    return false;
  }

  const ownerRef =
    selectedVertexRefForPathAnchor(
      ownerPath,
      anchorIndex
    );

  if (!ownerRef) {
    return false;
  }

  /*
   * Drag start must not alter cross-path vertex selection. The pointerdown
   * selection branch has already decided which vertices are selected.
   */
  if (
    !selectedVertexRefIsSelected(
      ownerPath,
      anchorIndex
    )
  ) {
    return false;
  }

  const refs =
    selectedVertexRefsPruned();

  const originals =
    refs
      .map(
        ref => {
          const path =
            pathForConstraintId(
              ref.pathId
            );

          const anchor =
            path?._anchors?.[
              ref.anchor
            ];

          if (
            !path ||
            !anchor
          ) {
            return null;
          }

          return {
            path,
            pathId:
              ref.pathId,
            index:
              ref.anchor,
            anchor: {
              x:
                anchor.x,
              y:
                anchor.y,
              inX:
                anchor.inX,
              inY:
                anchor.inY,
              outX:
                anchor.outX,
              outY:
                anchor.outY
            },
            canvasAnchor:
              canvasPointFromLocal(
                path,
                anchor.x,
                anchor.y
              )
          };
        }
      )
      .filter(
        Boolean
      );

  if (!originals.length) {
    return false;
  }

  selected =
    ownerPath;

  const ownerPathId =
    ensurePathConstraintId(
      ownerPath
    );

  const ownerIndices =
    refs
      .filter(
        ref =>
          ref.pathId ===
            ownerPathId
      )
      .map(
        ref =>
          ref.anchor
      );

  selectedAnchorIndices =
    new Set(
      ownerIndices
    );

  selectedAnchorIndex =
    anchorIndex;

  editDrag = {
    type:
      "anchor",
    multiPath:
      true,
    startCanvas: {
      x:
        point.x,
      y:
        point.y
    },
    originals
  };

  return true;
}

function updateMultiPathVertexDrag(
  point
) {
  if (
    !editDrag?.multiPath ||
    editDrag.type !==
      "anchor"
  ) {
    return false;
  }

  const dx =
    point.x -
    editDrag.startCanvas.x;

  const dy =
    point.y -
    editDrag.startCanvas.y;

  const touchedPaths =
    new Map();

  editDrag.originals.forEach(
    original => {
      const path =
        original.path;

      const anchor =
        path?._anchors?.[
          original.index
        ];

      if (
        !path ||
        !anchor
      ) {
        return;
      }

      const nextLocal =
        localPointFromCanvas(
          path,
          {
            x:
              original.canvasAnchor.x +
              dx,
            y:
              original.canvasAnchor.y +
              dy
          }
        );

      const localDx =
        nextLocal.x -
        original.anchor.x;

      const localDy =
        nextLocal.y -
        original.anchor.y;

      anchor.x =
        original.anchor.x +
        localDx;

      anchor.y =
        original.anchor.y +
        localDy;

      anchor.inX =
        original.anchor.inX +
        localDx;

      anchor.inY =
        original.anchor.inY +
        localDy;

      anchor.outX =
        original.anchor.outX +
        localDx;

      anchor.outY =
        original.anchor.outY +
        localDy;

      if (
        !touchedPaths.has(
          original.pathId
        )
      ) {
        touchedPaths.set(
          original.pathId,
          {
            path,
            indices:
              []
          }
        );
      }

      touchedPaths
        .get(
          original.pathId
        )
        .indices.push(
          original.index
        );
    }
  );

  /*
   * First satisfy constraints internal to each touched path, then satisfy
   * document-level constraints while all user-dragged vertices are locked.
   */
  touchedPaths.forEach(
    entry => {
      enforcePathGeometryConstraints(
        entry.path,
        new Set(
          entry.indices
        )
      );

      updatePathD(
        entry.path
      );
    }
  );

  const lockedKeys =
    new Set(
      editDrag.originals.map(
        original =>
          `${original.pathId}:${original.index}`
      )
    );

  enforceDocumentGeometryConstraints(
    lockedKeys
  );

  touchedPaths.forEach(
    entry => {
      updatePathD(
        entry.path
      );
    }
  );

  drawSelection();

  return true;
}

function beginGeometryHandleDrag(handle, point) {
  if (!selected || selectedItems.length !== 1) return;

  const t = getTranslation(selected);

  if (
    handle.dataset.handle ===
      "path-corner-radius"
  ) {
    const index =
      Number(
        handle.dataset.radiusIndex
      );

    if (
      !isPathLiveCornerEligible(
        selected,
        index
      )
    ) {
      return;
    }

    const localStart =
      localPointFromCanvas(
        selected,
        point
      );

    const anchor =
      selected._anchors[index];

    const startDistance =
      Math.hypot(
        localStart.x -
          anchor.x,
        localStart.y -
          anchor.y
      );

    const selectedIndices =
      (
        selectedAnchorIndices
          .has(index)
          ? [...selectedAnchorIndices]
          : [index]
      )
        .filter(candidate =>
          isPathLiveCornerEligible(
            selected,
            candidate
          )
        );

    editDrag = {
      type:
        "path-corner-radius",
      index,
      indices:
        selectedIndices,
      originalRadii:
        pathCornerRadii(
          selected,
          selected._anchors.length
        ),
      startDistance
    };

    return;
  }

  if (handle.dataset.handle === "polygon-corner-radius") {
    if (selected.tagName === "polygon") {
      selected = convertPolygonToCornerEditablePath(selected);
      selectedItems = [selected];
    }

    const index = Number(handle.dataset.radiusIndex);
    const points = polygonVertices(selected);
    const corner = points[index];
    const localStart = localPointFromCanvas(selected, point);
    const startDistance = vectorLength(
      localStart.x - corner.x,
      localStart.y - corner.y
    );

    editDrag = {
      type: "polygon-corner-radius",
      index,
      originalRadii: polygonCornerRadii(selected, points.length),
      corners: roundedCornerSelection.size
        ? [...roundedCornerSelection]
            .filter(key => /^p\d+$/.test(key))
            .map(key => Number(key.slice(1)))
            .filter(i => isRoundablePolygonCorner(points, i))
        : [index],
      startDistance
    };
    return;
  }

  if (handle.dataset.handle === "corner-radius") {
    if (selected.tagName === "rect") {
      selected = convertRectToCornerEditablePath(selected);
      selectedItems = [selected];
    }

    const corner = handle.dataset.radiusCorner;
    editDrag = {
      type: "corner-radius",
      corner,
      localStart: localPointFromCanvas(selected, point),
      direction: cornerInwardDirection(corner),
      originalRadii: { ...rectangleCornerRadii(selected) },
      corners: roundedCornerSelection.size
        ? [...roundedCornerSelection]
        : [corner],
      tx: t.x,
      ty: t.y
    };
    return;
  }

  if (handle.dataset.handle === "rotate") {
    const box =
      editableLocalBounds(
        selected
      );
    const localCenter = {
      x: box.x + box.width / 2,
      y: box.y + box.height / 2
    };
    const center = {
      x: localCenter.x + t.x,
      y: localCenter.y + t.y
    };

    editDrag = {
      type: "rotate",
      center,
      startAngle: angleBetween(center, point),
      originalRotation: getRotation(selected),
      tx: t.x,
      ty: t.y
    };
    return;
  }

  if (handle.dataset.anchorIndex !== undefined) {
    const index =
      Number(
        handle.dataset.anchorIndex
      );

    if (
      !selectedAnchorIndices.has(
        index
      )
    ) {
      setVertexAnchorSelection(
        index,
        false
      );
    } else {
      selectedAnchorIndex =
        index;
    }

    editDrag = {
      type: "anchor",
      index: selectedAnchorIndex,
      indices:
        [...selectedAnchorIndices],
      start: point,
      tx: t.x,
      ty: t.y
    };
    return;
  }

  if (handle.dataset.controlIndex !== undefined) {
    selectedAnchorIndex =
      Number(handle.dataset.controlIndex);

    editDrag = {
      type: "control",
      index: selectedAnchorIndex,
      side: handle.dataset.controlSide,
      start: point,
      tx: t.x,
      ty: t.y
    };
    return;
  }

  if (selected.tagName === "line") {
    editDrag = {
      type: handle.dataset.handle,
      tx: t.x,
      ty: t.y
    };
    return;
  }

  const box =
    editableLocalBounds(
      selected
    );
  const scale = getObjectScale(selected);

  editDrag = {
    type: "resize",
    handle: handle.dataset.handle,
    box: {
      left: box.x,
      top: box.y,
      right: box.x + box.width,
      bottom: box.y + box.height
    },
    aspectRatio: box.height ? box.width / box.height : 1,
    tx: t.x,
    ty: t.y,
    rotation: getRotation(selected),
    scaleX: scale.x,
    scaleY: scale.y,
    center: {
      x: box.x + box.width / 2,
      y: box.y + box.height / 2
    },
    perspectiveSource:
      perspective2State.visible &&
      selected.dataset.perspective2 === "true" &&
      selected.dataset.perspective2Source
        ? perspective2ShapeSourceData(selected)
        : null
  };
}


function updatePerspective2SourceFromResize(
  element,
  edit,
  left,
  top,
  right,
  bottom
) {
  if (
    !element ||
    !edit?.perspectiveSource ||
    !perspective2State.visible
  ) {
    return false;
  }

  const source = {
    ...edit.perspectiveSource
  };

  const handle =
    edit.handle || "";

  const originalStartX =
    Number(source.startX);

  const originalStartY =
    Number(source.startY);

  const originalEndX =
    Number(source.endX);

  const originalEndY =
    Number(source.endY);

  if (
    ![
      originalStartX,
      originalStartY,
      originalEndX,
      originalEndY
    ].every(Number.isFinite)
  ) {
    return false;
  }

  const oldLeft =
    edit.box.left;

  const oldTop =
    edit.box.top;

  const oldRight =
    edit.box.right;

  const oldBottom =
    edit.box.bottom;

  const oldW =
    Math.max(
      1e-9,
      oldRight - oldLeft
    );

  const oldH =
    Math.max(
      1e-9,
      oldBottom - oldTop
    );

  const newLeft =
    Math.min(
      left,
      right
    );

  const newTop =
    Math.min(
      top,
      bottom
    );

  const newW =
    Math.max(
      1,
      Math.abs(
        right - left
      )
    );

  const newH =
    Math.max(
      1,
      Math.abs(
        bottom - top
      )
    );

  const mapX =
    value =>
      newLeft +
      (
        (
          value -
          oldLeft
        ) /
        oldW
      ) *
      newW;

  const mapY =
    value =>
      newTop +
      (
        (
          value -
          oldTop
        ) /
        oldH
      ) *
      newH;

  /*
   * Resize the stored construction rectangle instead of applying a flat SVG
   * scale. Reprojection then keeps all affected edges converging to the
   * correct vanishing point(s).
   */
  source.startX =
    mapX(
      originalStartX
    );

  source.endX =
    mapX(
      originalEndX
    );

  source.startY =
    mapY(
      originalStartY
    );

  source.endY =
    mapY(
      originalEndY
    );

  setPerspective2ShapeSourceData(
    element,
    source
  );

  element.dataset.tx =
    "0";

  element.dataset.ty =
    "0";

  element.dataset.scaleX =
    "1";

  element.dataset.scaleY =
    "1";

  element.dataset.rotation =
    "0";

  applyObjectTransform(
    element
  );

  perspective2ProjectedPathFromSource(
    element,
    source
  );

  return true;
}

function updateGeometryHandleDrag(point) {
  if (!editDrag || !selected) return;

  if (
    editDrag.type === "anchor" &&
    editDrag.multiPath
  ) {
    updateMultiPathVertexDrag(
      point
    );

    return;
  }

  if (editDrag.type === "rotate") {
    const pointerAngle = angleBetween(editDrag.center, point);
    const delta = pointerAngle - editDrag.startAngle;
    const angle = snapRotationAngle(
      editDrag.originalRotation + delta
    );

    selected.dataset.rotation = angle;
    applyObjectTransform(selected);
    drawSelection();
    return;
  }

  const usesTransformScaling =
    editDrag?.type === "resize" &&
    (
      isGroup(selected) ||
      selected.tagName === "path" ||
      selected.dataset.compoundShape === "true" ||
      isRasterImageElement(selected)
    );

  const local = usesTransformScaling
    ? localPointFromCanvasWithTransform(
        selected,
        point,
        {
          tx: editDrag.tx,
          ty: editDrag.ty,
          rotation: editDrag.rotation,
          scaleX: editDrag.scaleX,
          scaleY: editDrag.scaleY,
          center: editDrag.center
        }
      )
    : localPointFromCanvas(selected, point);

  if (
    editDrag.type ===
      "path-corner-radius"
  ) {
    const anchor =
      selected._anchors[
        editDrag.index
      ];

    if (!anchor) return;

    const currentDistance =
      Math.hypot(
        local.x - anchor.x,
        local.y - anchor.y
      );

    const baseRadius =
      Number(
        editDrag.originalRadii[
          editDrag.index
        ] || 0
      );

    let nextRadius =
      Math.max(
        0,
        baseRadius +
          (
            currentDistance -
            editDrag.startDistance
          )
      );

    if (snapSettings.grid) {
      const gridRadius =
        Math.round(
          nextRadius /
          GRID_SIZE
        ) *
        GRID_SIZE;

      if (
        Math.abs(
          gridRadius -
          nextRadius
        ) <=
        snapThreshold()
      ) {
        nextRadius =
          gridRadius;
      }
    }

    const radii =
      [
        ...editDrag.originalRadii
      ];

    editDrag.indices.forEach(
      index => {
        radii[index] =
          Math.min(
            nextRadius,
            pathLiveCornerMaxRadius(
              selected,
              index
            )
          );
      }
    );

    selected.dataset
      .pathCornerRadii =
        JSON.stringify(
          radii
        );

    updatePathD(
      selected
    );

    drawSelection();
    return;
  }

  if (editDrag.type === "polygon-corner-radius") {
    const points = polygonVertices(selected);
    const corner = points[editDrag.index];
    const currentDistance = vectorLength(
      local.x - corner.x,
      local.y - corner.y
    );

    let nextRadius = Math.max(
      0,
      Number(editDrag.originalRadii[editDrag.index] || 0) +
      (currentDistance - editDrag.startDistance)
    );

    if (snapSettings.grid) {
      const gridRadius = Math.round(nextRadius / GRID_SIZE) * GRID_SIZE;
      if (Math.abs(gridRadius - nextRadius) <= snapThreshold()) {
        nextRadius = gridRadius;
      }
    }

    const radii = [...editDrag.originalRadii];

    editDrag.corners.forEach(index => {
      radii[index] = Math.min(
        nextRadius,
        polygonCornerMaxRadius(points, index)
      );
    });

    selected.dataset.cornerRadii = JSON.stringify(radii);
    updateRoundedPolygonPath(selected);
    drawSelection();
    return;
  }

  if (editDrag.type === "corner-radius") {
    const dx = local.x - editDrag.localStart.x;
    const dy = local.y - editDrag.localStart.y;
    const delta = (
      dx * editDrag.direction.x +
      dy * editDrag.direction.y
    ) / 2;

    const baseRadius = Number(
      editDrag.originalRadii[editDrag.corner] || 0
    );

    let nextRadius = Math.max(0, baseRadius + delta);

    if (snapSettings.grid) {
      const gridRadius = Math.round(nextRadius / GRID_SIZE) * GRID_SIZE;
      if (Math.abs(gridRadius - nextRadius) <= snapThreshold()) {
        nextRadius = gridRadius;
      }
    }

    const frame = rectangleFrame(selected);
    nextRadius = Math.min(
      nextRadius,
      frame.width / 2,
      frame.height / 2
    );

    editDrag.corners.forEach(corner => {
      const suffix = corner.charAt(0).toUpperCase() + corner.slice(1);
      selected.dataset[`corner${suffix}`] = nextRadius;
    });

    updateRoundedRectanglePath(selected);
    drawSelection();
    return;
  }

  if (editDrag.type === "anchor") {
    const primary =
      selected._anchors[
        editDrag.index
      ];

    if (!primary) return;

    const dx =
      local.x - primary.x;

    const dy =
      local.y - primary.y;

    const indices =
      Array.isArray(
        editDrag.indices
      ) &&
      editDrag.indices.length
        ? editDrag.indices
        : [editDrag.index];

    indices.forEach(index => {
      const anchor =
        selected._anchors[index];

      if (!anchor) return;

      anchor.x += dx;
      anchor.y += dy;
      anchor.inX += dx;
      anchor.inY += dy;
      anchor.outX += dx;
      anchor.outY += dy;
    });

    enforcePathGeometryConstraints(
      selected,
      new Set(indices)
    );

    enforceDocumentGeometryConstraints(
      lockedCrossConstraintKeysForPath(
        selected,
        indices
      )
    );

    updatePathD(selected);
    drawSelection();
    return;
  }

  if (editDrag.type === "control") {
    const a = selected._anchors[editDrag.index];

    if (editDrag.side === "in") {
      a.inX = local.x;
      a.inY = local.y;
    } else {
      a.outX = local.x;
      a.outY = local.y;
    }

    if (a.handleMode === "smooth") {
      const movedX =
        editDrag.side === "in"
          ? a.inX
          : a.outX;

      const movedY =
        editDrag.side === "in"
          ? a.inY
          : a.outY;

      const oppositeX =
        editDrag.side === "in"
          ? a.outX
          : a.inX;

      const oppositeY =
        editDrag.side === "in"
          ? a.outY
          : a.inY;

      const vx = movedX - a.x;
      const vy = movedY - a.y;
      const movedLength =
        Math.hypot(vx, vy);

      const oppositeLength =
        Math.hypot(
          oppositeX - a.x,
          oppositeY - a.y
        );

      if (movedLength > 1e-9) {
        const ux = vx / movedLength;
        const uy = vy / movedLength;

        if (editDrag.side === "in") {
          a.outX =
            a.x - ux * oppositeLength;
          a.outY =
            a.y - uy * oppositeLength;
        } else {
          a.inX =
            a.x - ux * oppositeLength;
          a.inY =
            a.y - uy * oppositeLength;
        }
      }
    }

    updatePathD(selected);
    drawSelection();
    return;
  }

  if (editDrag.type === "line-start") {
    selected.setAttribute("x1", local.x);
    selected.setAttribute("y1", local.y);
    drawSelection();
    return;
  }

  if (editDrag.type === "line-end") {
    selected.setAttribute("x2", local.x);
    selected.setAttribute("y2", local.y);
    drawSelection();
    return;
  }

  if (editDrag.type === "resize") {
    let { left, top, right, bottom } = editDrag.box;
    const handleName = editDrag.handle;

    if (handleName.includes("w")) left = local.x;
    if (handleName.includes("e")) right = local.x;
    if (handleName.includes("n")) top = local.y;
    if (handleName.includes("s")) bottom = local.y;

    if (handleName === "n" || handleName === "s") {
      left = editDrag.box.left;
      right = editDrag.box.right;
    }

    if (handleName === "e" || handleName === "w") {
      top = editDrag.box.top;
      bottom = editDrag.box.bottom;
    }

    const isCorner =
      handleName.length === 2 &&
      ["nw", "ne", "se", "sw"].includes(handleName);

    if (shiftDown && isCorner) {
      const ratio = editDrag.aspectRatio || 1;

      const fixedX = handleName.includes("w")
        ? editDrag.box.right
        : editDrag.box.left;

      const fixedY = handleName.includes("n")
        ? editDrag.box.bottom
        : editDrag.box.top;

      let dx = local.x - fixedX;
      let dy = local.y - fixedY;

      const widthFromX = Math.abs(dx);
      const widthFromY = Math.abs(dy) * ratio;

      let width;
      let height;

      if (widthFromX >= widthFromY) {
        width = Math.max(1, widthFromX);
        height = width / ratio;
      } else {
        height = Math.max(1, Math.abs(dy));
        width = height * ratio;
      }

      const sx = Math.sign(dx || (handleName.includes("w") ? -1 : 1));
      const sy = Math.sign(dy || (handleName.includes("n") ? -1 : 1));

      const movingX = fixedX + sx * width;
      const movingY = fixedY + sy * height;

      if (handleName.includes("w")) {
        left = movingX;
        right = fixedX;
      } else {
        left = fixedX;
        right = movingX;
      }

      if (handleName.includes("n")) {
        top = movingY;
        bottom = fixedY;
      } else {
        top = fixedY;
        bottom = movingY;
      }
    }

    const x = Math.min(left, right);
    const y = Math.min(top, bottom);
    const w = Math.max(1, Math.abs(right - left));
    const hgt = Math.max(1, Math.abs(bottom - top));

    if (
      editDrag.perspectiveSource &&
      perspective2State.visible &&
      selected.dataset.perspective2 === "true"
    ) {
      updatePerspective2SourceFromResize(
        selected,
        editDrag,
        left,
        top,
        right,
        bottom
      );

      drawSelection();
      return;
    }

    if (usesTransformScaling) {
      const oldW = Math.max(
        1e-9,
        editDrag.box.right - editDrag.box.left
      );
      const oldH = Math.max(
        1e-9,
        editDrag.box.bottom - editDrag.box.top
      );

      const nextScaleX =
        editDrag.scaleX * (w / oldW);
      const nextScaleY =
        editDrag.scaleY * (hgt / oldH);

      const handleName = editDrag.handle;

      const fixedLocal = {
        x:
          handleName.includes("w")
            ? editDrag.box.right
            : handleName.includes("e")
              ? editDrag.box.left
              : (editDrag.box.left + editDrag.box.right) / 2,
        y:
          handleName.includes("n")
            ? editDrag.box.bottom
            : handleName.includes("s")
              ? editDrag.box.top
              : (editDrag.box.top + editDrag.box.bottom) / 2
      };

      /*
       * Side handles fix the opposite side's midpoint; corner handles fix the
       * opposite corner. The original fixed canvas point is kept stationary
       * by compensating object translation after scaling.
       */
      const originalFixedCanvas = (() => {
        const center = editDrag.center;
        const scaled = {
          x: center.x +
            (fixedLocal.x - center.x) * editDrag.scaleX,
          y: center.y +
            (fixedLocal.y - center.y) * editDrag.scaleY
        };
        const rotated = rotatePoint(
          scaled,
          center,
          editDrag.rotation
        );

        return {
          x: rotated.x + editDrag.tx,
          y: rotated.y + editDrag.ty
        };
      })();

      selected.dataset.scaleX = String(nextScaleX);
      selected.dataset.scaleY = String(nextScaleY);
      selected.dataset.tx = String(editDrag.tx);
      selected.dataset.ty = String(editDrag.ty);
      applyObjectTransform(selected);

      const movedFixedCanvas = canvasPointFromLocal(
        selected,
        fixedLocal.x,
        fixedLocal.y
      );

      selected.dataset.tx = String(
        editDrag.tx +
        originalFixedCanvas.x -
        movedFixedCanvas.x
      );
      selected.dataset.ty = String(
        editDrag.ty +
        originalFixedCanvas.y -
        movedFixedCanvas.y
      );

      applyObjectTransform(selected);

      if (
        isRasterImageElement(
          selected
        )
      ) {
        ensureImageCropClip(
          selected,
          imageCropTarget === selected &&
            imageCropDraft
            ? imageCropDraft
            : imageCropForElement(
                selected
              )
        );
      }
    } else if (selected.tagName === "rect") {
      selected.setAttribute("x", x);
      selected.setAttribute("y", y);
      selected.setAttribute("width", w);
      selected.setAttribute("height", hgt);
    } else if (selected.dataset.roundedRect === "true") {
      selected.dataset.rectX = x;
      selected.dataset.rectY = y;
      selected.dataset.rectWidth = w;
      selected.dataset.rectHeight = hgt;
      updateRoundedRectanglePath(selected);
    } else if (selected.tagName === "ellipse") {
      selected.setAttribute("cx", x + w / 2);
      selected.setAttribute("cy", y + hgt / 2);
      selected.setAttribute("rx", w / 2);
      selected.setAttribute("ry", hgt / 2);
    } else if (selected.dataset.roundedPolygon === "true") {
      const oldPoints = polygonVertices(selected);
      const oldBox = editDrag.box;
      const oldW = Math.max(1e-9, oldBox.right - oldBox.left);
      const oldH = Math.max(1e-9, oldBox.bottom - oldBox.top);

      const nextPoints = oldPoints.map(point => ({
        x: x + ((point.x - oldBox.left) / oldW) * w,
        y: y + ((point.y - oldBox.top) / oldH) * hgt
      }));

      const scale = Math.min(w / oldW, hgt / oldH);
      const nextRadii = polygonCornerRadii(selected, oldPoints.length)
        .map(radius => Math.max(0, radius * Math.abs(scale)));

      selected.dataset.polygonVertices = JSON.stringify(nextPoints);
      selected.dataset.cornerRadii = JSON.stringify(nextRadii);
      updateRoundedPolygonPath(selected);
    } else if (selected.tagName === "polygon" && selected.dataset.shapeType) {
      updateStandardPolygon(selected, x, y, w, hgt);
    }

    drawSelection();
  }
}


/* ---------------- SHAPE BUILDER ---------------- */

function isShapeBuilderEligible(element) {
  if (!isLayerInteractive(element)) return false;

  if (
    element.dataset
      ?.shapeBuilderGeoJSON ===
      "true"
  ) {
    return true;
  }

  if (
    element.tagName === "rect" ||
    element.tagName === "ellipse" ||
    element.tagName === "polygon"
  ) {
    return true;
  }

  return (
    (element.tagName === "path" && element.dataset.closed === "true") ||
    element.dataset.compoundShape === "true"
  );
}

function pointInsideShape(element, point) {
  const localPoint = localPointFromCanvas(element, point);
  const x = localPoint.x;
  const y = localPoint.y;

  if (element.tagName === "rect") {
    const rx = Number(element.getAttribute("x"));
    const ry = Number(element.getAttribute("y"));
    const rw = Number(element.getAttribute("width"));
    const rh = Number(element.getAttribute("height"));

    return (
      x >= rx &&
      x <= rx + rw &&
      y >= ry &&
      y <= ry + rh
    );
  }

  if (element.tagName === "polygon") {
    const pointList = (element.getAttribute("points") || "")
      .trim()
      .split(/\s+/)
      .map(pair => pair.split(",").map(Number))
      .filter(pair => pair.length === 2 && pair.every(Number.isFinite));

    let inside = false;

    for (let i = 0, j = pointList.length - 1; i < pointList.length; j = i++) {
      const [xi, yi] = pointList[i];
      const [xj, yj] = pointList[j];

      const intersects =
        ((yi > y) !== (yj > y)) &&
        (x < ((xj - xi) * (y - yi)) / ((yj - yi) || 1e-9) + xi);

      if (intersects) inside = !inside;
    }

    return inside;
  }

  if (element.tagName === "ellipse") {
    const cx = Number(element.getAttribute("cx"));
    const cy = Number(element.getAttribute("cy"));
    const erx = Math.max(0.0001, Number(element.getAttribute("rx")));
    const ery = Math.max(0.0001, Number(element.getAttribute("ry")));

    return (
      ((x - cx) ** 2) / (erx ** 2) +
      ((y - cy) ** 2) / (ery ** 2)
    ) <= 1;
  }

  if (
    element.tagName === "path" &&
    typeof element.isPointInFill === "function"
  ) {
    try {
      return element.isPointInFill(new DOMPoint(x, y));
    } catch {
      return false;
    }
  }

  return false;
}

function densifyBuilderStroke(points, spacing = 4) {
  if (points.length < 2) return [...points];

  const dense = [points[0]];

  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const distance = Math.hypot(b.x - a.x, b.y - a.y);
    const steps = Math.max(1, Math.ceil(distance / spacing));

    for (let step = 1; step <= steps; step++) {
      const ratio = step / steps;
      dense.push({
        x: a.x + (b.x - a.x) * ratio,
        y: a.y + (b.y - a.y) * ratio
      });
    }
  }

  return dense;
}

function paperRegionIsUsable(item) {
  if (!item) return false;

  const bounds = item.bounds;
  if (!bounds || bounds.width < 0.01 || bounds.height < 0.01) {
    return false;
  }

  const area = Math.abs(Number(item.area || 0));
  return area > 0.01;
}

function removePaperItem(item) {
  if (item && typeof item.remove === "function") {
    try {
      item.remove();
    } catch {
      // Paper items created with insert:false can already be detached.
    }
  }
}

function normalizePaperBooleanGeometry(item) {
  if (!item) return item;

  /*
   * Shape Builder operates on fill regions only.
   * Never allow source stroke/dash appearance to participate in or survive
   * Paper.js boolean operations.
   */
  try {
    item.strokeColor = null;
    item.strokeWidth = 0;
    item.dashArray = [];
    item.dashOffset = 0;
    item.opacity = 1;

    /*
     * Give boolean paths a simple opaque fill so Paper treats them only as
     * closed region geometry. The editor's real appearance is reapplied after
     * the boolean result is imported.
     */
    if ("fillColor" in item) {
      item.fillColor = new paper.Color("#000000");
    }
  } catch {
    // Some imported container items expose style through their children only.
  }

  if (item.children?.length) {
    item.children.forEach(child =>
      normalizePaperBooleanGeometry(child)
    );
  }

  return item;
}

function buildShapeBuilderRegionsPaperLegacy(elements) {
  if (!ensurePaperReady()) return false;

  paper.project.clear();

  const sourceItems = elements
    .map(svgShapeToPaper)
    .map(normalizePaperBooleanGeometry);

  if (sourceItems.some(item => !item)) {
    sourceItems.forEach(removePaperItem);
    paper.project.clear();
    return false;
  }

  let regions = [];

  sourceItems.forEach((sourceItem, sourceIndex) => {
    if (!regions.length) {
      const initial = sourceItem.clone({ insert: false });

      if (paperRegionIsUsable(initial)) {
        regions.push({
          item: initial,
          sources: new Set([sourceIndex])
        });
      } else {
        removePaperItem(initial);
      }

      return;
    }

    const previousRegions = regions;
    const nextRegions = [];
    let remaining = sourceItem.clone({ insert: false });

    previousRegions.forEach(region => {
      const intersection = normalizePaperBooleanGeometry(
        region.item.intersect(
          sourceItem,
          { insert: false }
        )
      );

      const outside = normalizePaperBooleanGeometry(
        region.item.subtract(
          sourceItem,
          { insert: false }
        )
      );

      if (paperRegionIsUsable(outside)) {
        nextRegions.push({
          item: outside,
          sources: new Set(region.sources)
        });
      } else {
        removePaperItem(outside);
      }

      if (paperRegionIsUsable(intersection)) {
        nextRegions.push({
          item: intersection,
          sources: new Set([
            ...region.sources,
            sourceIndex
          ])
        });
      } else {
        removePaperItem(intersection);
      }

      if (remaining && paperRegionIsUsable(remaining)) {
        const reduced = normalizePaperBooleanGeometry(
          remaining.subtract(
            region.item,
            { insert: false }
          )
        );

        removePaperItem(remaining);
        remaining = reduced;
      }

      removePaperItem(region.item);
    });

    if (paperRegionIsUsable(remaining)) {
      nextRegions.push({
        item: remaining,
        sources: new Set([sourceIndex])
      });
    } else {
      removePaperItem(remaining);
    }

    regions = nextRegions;
  });

  sourceItems.forEach(removePaperItem);

  shapeBuilderSources = [...elements];
  shapeBuilderRegions = regions.map((region, index) => ({
    ...region,
    id: `builder-region-${index}`
  }));

  return shapeBuilderRegions.length > 0;
}



function shapeBuilderTopologyElementSignature(
  element
) {
  if (!element) return "";

  const attributes = [
    "x",
    "y",
    "width",
    "height",
    "cx",
    "cy",
    "rx",
    "ry",
    "r",
    "points",
    "d",
    "transform"
  ];

  const attributeSignature =
    attributes
      .map(
        name =>
          `${name}:${element.getAttribute(name) || ""}`
      )
      .join("|");

  const dataSignature = [
    element.dataset.tx || "",
    element.dataset.ty || "",
    element.dataset.rotation || "",
    element.dataset.scaleX || "",
    element.dataset.scaleY || "",
    element.dataset.closed || "",
    element.dataset.compoundShape || "",
    element.dataset.shapeBuilderGeometry || ""
  ].join("|");

  return `${element.tagName}:${attributeSignature}:${dataSignature}`;
}

function shapeBuilderTopologySelectionKey(
  elements
) {
  return elements
    .map(
      shapeBuilderTopologyElementSignature
    )
    .join("||");
}

function clearShapeBuilderTopologyCache() {
  shapeBuilderTopologyCacheKey = "";
  shapeBuilderTopologyCacheRegions = null;
  shapeBuilderTopologyCacheSources = [];
}

function cloneShapeBuilderTopologyRegion(
  region
) {
  return {
    ...region,
    sources:
      new Set(
        region.sources
      ),
    /*
     * Keep GeoJSON immutable/shared; defer Paper geometry creation until a
     * merge/output path actually needs it.
     */
    item:
      null
  };
}

function restoreShapeBuilderTopologyCache(
  elements
) {
  const key =
    shapeBuilderTopologySelectionKey(
      elements
    );

  if (
    !shapeBuilderTopologyCacheRegions ||
    shapeBuilderTopologyCacheKey !==
      key ||
    shapeBuilderTopologyCacheSources.length !==
      elements.length ||
    shapeBuilderTopologyCacheSources.some(
      (source, index) =>
        source !== elements[index]
    )
  ) {
    return false;
  }

  shapeBuilderSources =
    [...elements];

  shapeBuilderRegions =
    shapeBuilderTopologyCacheRegions.map(
      cloneShapeBuilderTopologyRegion
    );

  shapeBuilderTopologyFaceCount =
    shapeBuilderRegions.length;

  updateShapeBuilderTopologyStatus();

  return true;
}

function cacheShapeBuilderTopologyRegions(
  elements,
  regions
) {
  shapeBuilderTopologyCacheKey =
    shapeBuilderTopologySelectionKey(
      elements
    );

  shapeBuilderTopologyCacheSources =
    [...elements];

  shapeBuilderTopologyCacheRegions =
    regions.map(
      cloneShapeBuilderTopologyRegion
    );
}

function shapeBuilderTopologyRound(value) {
  const number =
    Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.round(
    number * 1e6
  ) / 1e6;
}

function shapeBuilderTopologyCanvasPoint(
  element,
  x,
  y
) {
  /*
   * Top-level editor objects use the editor's own geometry transform model.
   * This is the same coordinate system used by selection, Shape Builder
   * pointer positions and pointInsideShape().
   */
  if (
    element?.dataset
      ?.object === "true"
  ) {
    try {
      const transformed =
        canvasPointFromLocal(
          element,
          Number(x) || 0,
          Number(y) || 0
        );

      return [
        shapeBuilderTopologyRound(
          transformed.x
        ),
        shapeBuilderTopologyRound(
          transformed.y
        )
      ];
    } catch {}
  }

  /*
   * Nested imported compound geometry does not carry editor object metadata,
   * so fall back to SVG CTM for those child nodes.
   */
  const point =
    new DOMPoint(
      Number(x) || 0,
      Number(y) || 0
    );

  try {
    const matrix =
      element?.getCTM?.();

    if (matrix) {
      const transformed =
        point.matrixTransform(
          matrix
        );

      return [
        shapeBuilderTopologyRound(
          transformed.x
        ),
        shapeBuilderTopologyRound(
          transformed.y
        )
      ];
    }
  } catch {}

  return [
    shapeBuilderTopologyRound(
      point.x
    ),
    shapeBuilderTopologyRound(
      point.y
    )
  ];
}

function shapeBuilderTopologyCloseRing(
  coordinates
) {
  const clean = [];

  coordinates.forEach(
    coordinate => {
      if (
        !Array.isArray(coordinate) ||
        coordinate.length < 2
      ) {
        return;
      }

      const point = [
        shapeBuilderTopologyRound(
          coordinate[0]
        ),
        shapeBuilderTopologyRound(
          coordinate[1]
        )
      ];

      const previous =
        clean[clean.length - 1];

      if (
        !previous ||
        Math.hypot(
          point[0] - previous[0],
          point[1] - previous[1]
        ) > 1e-7
      ) {
        clean.push(point);
      }
    }
  );

  if (clean.length < 3) {
    return [];
  }

  const first = clean[0];
  const last =
    clean[clean.length - 1];

  if (
    Math.hypot(
      first[0] - last[0],
      first[1] - last[1]
    ) > 1e-7
  ) {
    clean.push([
      first[0],
      first[1]
    ]);
  }

  return clean;
}

function shapeBuilderTopologyEllipseRing(
  element
) {
  const tag =
    element.tagName.toLowerCase();

  const cx =
    Number(
      element.getAttribute("cx")
    ) || 0;

  const cy =
    Number(
      element.getAttribute("cy")
    ) || 0;

  const rx =
    tag === "circle"
      ? Number(
          element.getAttribute("r")
        ) || 0
      : Number(
          element.getAttribute("rx")
        ) || 0;

  const ry =
    tag === "circle"
      ? rx
      : Number(
          element.getAttribute("ry")
        ) || 0;

  if (
    rx <= 0 ||
    ry <= 0
  ) {
    return [];
  }

  /*
   * Divisible by 4 so exact circle cardinal points are always present.
   * This makes exact square/circle tangencies graph vertices.
   */
  const steps = 128;
  const coordinates = [];

  for (
    let index = 0;
    index < steps;
    index += 1
  ) {
    const angle =
      index / steps *
      Math.PI * 2;

    coordinates.push(
      shapeBuilderTopologyCanvasPoint(
        element,
        cx +
          Math.cos(angle) * rx,
        cy +
          Math.sin(angle) * ry
      )
    );
  }

  return shapeBuilderTopologyCloseRing(
    coordinates
  );
}

function shapeBuilderTopologySampleRing(
  element
) {
  if (
    typeof element.getTotalLength !==
      "function" ||
    typeof element.getPointAtLength !==
      "function"
  ) {
    return [];
  }

  let length = 0;

  try {
    length =
      Number(
        element.getTotalLength()
      ) || 0;
  } catch {
    return [];
  }

  if (length <= 1e-6) {
    return [];
  }

  /*
   * Topology does not need render-level sampling density. Keep enough points
   * for stable curve intersections, but cap aggressively for interaction.
   */
  let steps =
    Math.ceil(
      length /
      Math.max(
        1.25,
        1.75 /
          Math.max(
            zoom,
            0.1
          )
      )
    );

  steps =
    Math.max(
      96,
      Math.min(
        1024,
        steps
      )
    );

  steps +=
    (4 - steps % 4) % 4;

  const coordinates = [];

  for (
    let index = 0;
    index < steps;
    index += 1
  ) {
    const point =
      element.getPointAtLength(
        length *
        index /
        steps
      );

    coordinates.push(
      shapeBuilderTopologyCanvasPoint(
        element,
        point.x,
        point.y
      )
    );
  }

  return shapeBuilderTopologyCloseRing(
    coordinates
  );
}

function shapeBuilderTopologyRectRing(
  element
) {
  const x =
    Number(
      element.getAttribute("x")
    ) || 0;

  const y =
    Number(
      element.getAttribute("y")
    ) || 0;

  const width =
    Number(
      element.getAttribute("width")
    ) || 0;

  const height =
    Number(
      element.getAttribute("height")
    ) || 0;

  if (
    width <= 0 ||
    height <= 0
  ) {
    return [];
  }

  if (
    Number(
      element.getAttribute("rx")
    ) > 0 ||
    Number(
      element.getAttribute("ry")
    ) > 0
  ) {
    return shapeBuilderTopologySampleRing(
      element
    );
  }

  return shapeBuilderTopologyCloseRing([
    shapeBuilderTopologyCanvasPoint(
      element,
      x,
      y
    ),
    shapeBuilderTopologyCanvasPoint(
      element,
      x + width,
      y
    ),
    shapeBuilderTopologyCanvasPoint(
      element,
      x + width,
      y + height
    ),
    shapeBuilderTopologyCanvasPoint(
      element,
      x,
      y + height
    )
  ]);
}

function shapeBuilderTopologyPolygonRing(
  element
) {
  const values =
    (
      element.getAttribute("points") ||
      ""
    )
      .trim()
      .replace(/,/g, " ")
      .split(/\s+/)
      .map(Number)
      .filter(Number.isFinite);

  const coordinates = [];

  for (
    let index = 0;
    index + 1 < values.length;
    index += 2
  ) {
    coordinates.push(
      shapeBuilderTopologyCanvasPoint(
        element,
        values[index],
        values[index + 1]
      )
    );
  }

  return shapeBuilderTopologyCloseRing(
    coordinates
  );
}

function shapeBuilderTopologyRingForNode(
  element
) {
  const tag =
    element?.tagName
      ?.toLowerCase();

  if (
    tag === "circle" ||
    tag === "ellipse"
  ) {
    return shapeBuilderTopologyEllipseRing(
      element
    );
  }

  if (tag === "rect") {
    return shapeBuilderTopologyRectRing(
      element
    );
  }

  if (tag === "polygon") {
    return shapeBuilderTopologyPolygonRing(
      element
    );
  }

  if (tag === "path") {
    return shapeBuilderTopologySampleRing(
      element
    );
  }

  return [];
}


function shapeBuilderTopologyPersistedGeometry(
  element
) {
  if (
    !element ||
    element.dataset
      ?.shapeBuilderGeoJSON !==
      "true" ||
    !element.dataset
      ?.shapeBuilderGeometry
  ) {
    return null;
  }

  try {
    const geometry =
      JSON.parse(
        element.dataset
          .shapeBuilderGeometry
      );

    return shapeBuilderCleanGeoJSON(
      geometry
    );
  } catch {
    return null;
  }
}

function shapeBuilderTopologyRingsFromGeoJSON(
  geometry
) {
  if (!geometry) {
    return [];
  }

  if (
    geometry.type ===
    "Polygon"
  ) {
    return (
      geometry.coordinates ||
      []
    );
  }

  if (
    geometry.type ===
    "MultiPolygon"
  ) {
    return (
      geometry.coordinates ||
      []
    ).flatMap(
      polygon =>
        polygon
    );
  }

  return [];
}

function shapeBuilderTopologyBoundaryRings(
  element
) {
  const persisted =
    shapeBuilderTopologyPersistedGeometry(
      element
    );

  if (persisted) {
    return shapeBuilderTopologyRingsFromGeoJSON(
      persisted
    );
  }

  const direct =
    shapeBuilderTopologyRingForNode(
      element
    );

  if (direct.length >= 4) {
    return [direct];
  }

  return [
    ...(
      element.querySelectorAll?.(
        "path,rect,ellipse,circle,polygon"
      ) || []
    )
  ]
    .map(
      shapeBuilderTopologyRingForNode
    )
    .filter(
      ring =>
        ring.length >= 4
    );
}


function shapeBuilderTopologyProjectPointToSegment(
  point,
  start,
  end
) {
  const px =
    Number(point?.[0]) || 0;

  const py =
    Number(point?.[1]) || 0;

  const ax =
    Number(start?.[0]) || 0;

  const ay =
    Number(start?.[1]) || 0;

  const bx =
    Number(end?.[0]) || 0;

  const by =
    Number(end?.[1]) || 0;

  const dx =
    bx - ax;

  const dy =
    by - ay;

  const lengthSquared =
    dx * dx +
    dy * dy;

  if (
    lengthSquared <=
    1e-12
  ) {
    return {
      point: [ax, ay],
      t: 0,
      distance:
        Math.hypot(
          px - ax,
          py - ay
        )
    };
  }

  const rawT =
    (
      (px - ax) * dx +
      (py - ay) * dy
    ) /
    lengthSquared;

  const t =
    Math.max(
      0,
      Math.min(
        1,
        rawT
      )
    );

  const x =
    ax + dx * t;

  const y =
    ay + dy * t;

  return {
    point: [
      shapeBuilderTopologyRound(x),
      shapeBuilderTopologyRound(y)
    ],
    t,
    distance:
      Math.hypot(
        px - x,
        py - y
      )
  };
}

function shapeBuilderTopologySnapTouchingRings(
  rings,
  tolerance = 0.08
) {
  const openRings =
    rings.map(
      ring =>
        ring
          .slice(0, -1)
          .map(
            point => [
              Number(point[0]) || 0,
              Number(point[1]) || 0
            ]
          )
    );

  const snappedVertices =
    openRings.map(
      ring =>
        ring.map(
          () => null
        )
    );

  const segmentSplits =
    openRings.map(
      ring =>
        ring.map(
          () => []
        )
    );

  /*
   * Precompute segment bounding boxes so most vertex/segment pairs can be
   * rejected with four comparisons instead of a projection calculation.
   */
  const segmentBoxes =
    openRings.map(
      ring =>
        ring.map(
          (
            start,
            segmentIndex
          ) => {
            const end =
              ring[
                (
                  segmentIndex + 1
                ) %
                ring.length
              ];

            return {
              start,
              end,
              minX:
                Math.min(
                  start[0],
                  end[0]
                ) -
                tolerance,
              maxX:
                Math.max(
                  start[0],
                  end[0]
                ) +
                tolerance,
              minY:
                Math.min(
                  start[1],
                  end[1]
                ) -
                tolerance,
              maxY:
                Math.max(
                  start[1],
                  end[1]
                ) +
                tolerance
            };
          }
        )
    );

  let touchCount = 0;
  let projectionChecks = 0;

  for (
    let ringIndex = 0;
    ringIndex < openRings.length;
    ringIndex += 1
  ) {
    const ring =
      openRings[ringIndex];

    for (
      let vertexIndex = 0;
      vertexIndex < ring.length;
      vertexIndex += 1
    ) {
      const vertex =
        ring[vertexIndex];

      let best = null;

      for (
        let targetRingIndex = 0;
        targetRingIndex < openRings.length;
        targetRingIndex += 1
      ) {
        if (
          targetRingIndex ===
          ringIndex
        ) {
          continue;
        }

        const boxes =
          segmentBoxes[
            targetRingIndex
          ];

        for (
          let segmentIndex = 0;
          segmentIndex < boxes.length;
          segmentIndex += 1
        ) {
          const box =
            boxes[
              segmentIndex
            ];

          if (
            vertex[0] <
              box.minX ||
            vertex[0] >
              box.maxX ||
            vertex[1] <
              box.minY ||
            vertex[1] >
              box.maxY
          ) {
            continue;
          }

          projectionChecks += 1;

          const projection =
            shapeBuilderTopologyProjectPointToSegment(
              vertex,
              box.start,
              box.end
            );

          if (
            projection.distance >
            tolerance
          ) {
            continue;
          }

          if (
            !best ||
            projection.distance <
              best.distance
          ) {
            best = {
              ...projection,
              targetRingIndex,
              segmentIndex
            };
          }
        }
      }

      if (!best) {
        continue;
      }

      snappedVertices[
        ringIndex
      ][vertexIndex] =
        best.point;

      segmentSplits[
        best.targetRingIndex
      ][best.segmentIndex]
        .push({
          point:
            best.point,
          t:
            best.t
        });

      touchCount += 1;
    }
  }

  shapeBuilderTopologyTouchChecks =
    projectionChecks;

  openRings.forEach(
    (
      ring,
      ringIndex
    ) => {
      ring.forEach(
        (
          point,
          vertexIndex
        ) => {
          const snapped =
            snappedVertices[
              ringIndex
            ][vertexIndex];

          if (snapped) {
            point[0] =
              snapped[0];

            point[1] =
              snapped[1];
          }
        }
      );
    }
  );

  const rebuilt =
    openRings.map(
      (
        ring,
        ringIndex
      ) => {
        const result = [];

        for (
          let segmentIndex = 0;
          segmentIndex < ring.length;
          segmentIndex += 1
        ) {
          const start =
            ring[
              segmentIndex
            ];

          result.push([
            shapeBuilderTopologyRound(
              start[0]
            ),
            shapeBuilderTopologyRound(
              start[1]
            )
          ]);

          const splits =
            segmentSplits[
              ringIndex
            ][segmentIndex]
              .filter(
                split =>
                  split.t >
                    1e-7 &&
                  split.t <
                    1 - 1e-7
              )
              .sort(
                (a, b) =>
                  a.t - b.t
              );

          splits.forEach(
            split => {
              const previous =
                result[
                  result.length - 1
                ];

              if (
                !previous ||
                Math.hypot(
                  split.point[0] -
                    previous[0],
                  split.point[1] -
                    previous[1]
                ) >
                  1e-7
              ) {
                result.push([
                  split.point[0],
                  split.point[1]
                ]);
              }
            }
          );
        }

        return shapeBuilderTopologyCloseRing(
          result
        );
      }
    );

  return {
    rings:
      rebuilt,
    touchCount
  };
}

function shapeBuilderTopologyLineGeoJSON(
  elements
) {
  const rawCoordinates =
    elements.flatMap(
      shapeBuilderTopologyBoundaryRings
    );

  shapeBuilderTopologyBoundaryCount =
    rawCoordinates.length;

  const snapped =
    shapeBuilderTopologySnapTouchingRings(
      rawCoordinates,
      0.08
    );

  shapeBuilderTopologyTouchSnapCount =
    snapped.touchCount;

  console.info(
    "JSTS Shape Builder touch noding",
    {
      boundaries:
        rawCoordinates.length,
      snappedTouches:
        snapped.touchCount
    }
  );

  return {
    type:
      "MultiLineString",
    coordinates:
      snapped.rings
  };
}

function shapeBuilderTopologyGeoJSONPolygons(
  geometry
) {
  if (!geometry) {
    return [];
  }

  if (
    geometry.type === "Polygon"
  ) {
    return [geometry];
  }

  if (
    geometry.type === "MultiPolygon"
  ) {
    return geometry.coordinates.map(
      coordinates => ({
        type:
          "Polygon",
        coordinates
      })
    );
  }

  if (
    geometry.type ===
      "GeometryCollection"
  ) {
    return geometry.geometries.flatMap(
      shapeBuilderTopologyGeoJSONPolygons
    );
  }

  return [];
}

function shapeBuilderTopologyPaperItem(
  polygon
) {
  if (
    !polygon ||
    polygon.type !== "Polygon" ||
    !polygon.coordinates?.length
  ) {
    return null;
  }

  const makePath =
    ring => {
      const path =
        new paper.Path({
          insert: false
        });

      ring
        .slice(0, -1)
        .forEach(
          coordinate => {
            path.add(
              new paper.Point(
                coordinate[0],
                coordinate[1]
              )
            );
          }
        );

      path.closed = true;
      return path;
    };

  if (
    polygon.coordinates.length === 1
  ) {
    return normalizePaperBooleanGeometry(
      makePath(
        polygon.coordinates[0]
      )
    );
  }

  const compound =
    new paper.CompoundPath({
      insert: false
    });

  polygon.coordinates.forEach(
    (ring, index) => {
      const path =
        makePath(ring);

      if (
        index > 0 &&
        compound.firstChild &&
        Math.sign(
          Number(path.area) || 0
        ) ===
          Math.sign(
            Number(
              compound.firstChild.area
            ) || 0
          )
      ) {
        path.reverse();
      }

      compound.addChild(path);
    }
  );

  return normalizePaperBooleanGeometry(
    compound
  );
}


function shapeBuilderTopologyPolygonGeoJSONFromRing(
  ring
) {
  if (
    !Array.isArray(ring) ||
    ring.length < 4
  ) {
    return null;
  }

  return {
    type:
      "Polygon",
    coordinates: [
      ring
    ]
  };
}

function shapeBuilderTopologySourceGeometry(
  element
) {
  if (
    typeof window.jsts ===
      "undefined"
  ) {
    return null;
  }

  const rings =
    shapeBuilderTopologyBoundaryRings(
      element
    );

  if (!rings.length) {
    return null;
  }

  const reader =
    new window.jsts.io
      .GeoJSONReader();

  /*
   * Simple editor shapes are one filled ring. This covers rects, ellipses,
   * polygons and ordinary closed paths directly.
   */
  if (rings.length === 1) {
    try {
      return reader.read(
        shapeBuilderTopologyPolygonGeoJSONFromRing(
          rings[0]
        )
      );
    } catch {
      return null;
    }
  }

  /*
   * For compound/multi-contour source objects, polygonize that source's own
   * linework first, then union its filled faces. This keeps classification in
   * exactly the same JSTS coordinate system as the global arrangement.
   */
  try {
    const polygonizer =
      new window.jsts.operation
        .polygonize
        .Polygonizer();

    const linework =
      reader.read({
        type:
          "MultiLineString",
        coordinates:
          rings
      });

    const noded =
      window.jsts.operation
        .union
        .UnaryUnionOp
        .union(
          linework
        );

    polygonizer.add(
      noded
    );

    const polygons =
      polygonizer.getPolygons();

    const geometries = [];

    for (
      let index = 0;
      index < polygons.size();
      index += 1
    ) {
      geometries.push(
        polygons.get(index)
      );
    }

    if (!geometries.length) {
      return null;
    }

    if (geometries.length === 1) {
      return geometries[0];
    }

    const factory =
      new window.jsts.geom
        .GeometryFactory();

    return window.jsts.operation
      .union
      .UnaryUnionOp
      .union(
        factory.createGeometryCollection(
          geometries
        )
      );
  } catch {
    return null;
  }
}

function shapeBuilderTopologySourceGeometries(
  elements
) {
  return elements.map(
    shapeBuilderTopologySourceGeometry
  );
}

function shapeBuilderTopologySourcesForPolygon(
  polygon,
  sourceGeometries
) {
  if (
    typeof window.jsts ===
      "undefined"
  ) {
    return new Set();
  }

  const reader =
    new window.jsts.io
      .GeoJSONReader();

  let faceGeometry =
    null;

  let interiorPoint =
    null;

  try {
    faceGeometry =
      reader.read(
        polygon
      );

    interiorPoint =
      faceGeometry
        .getInteriorPoint();
  } catch {
    return new Set();
  }

  if (!interiorPoint) {
    return new Set();
  }

  const sources =
    new Set();

  sourceGeometries.forEach(
    (
      sourceGeometry,
      index
    ) => {
      if (!sourceGeometry) {
        return;
      }

      try {
        /*
         * covers() includes boundary points; contains() is strict interior.
         * The polygonizer's interior point should normally be interior, but
         * covers gives us numerical tolerance at exact tangent arrangements.
         */
        const inside =
          typeof sourceGeometry
            .covers ===
            "function"
            ? sourceGeometry
                .covers(
                  interiorPoint
                )
            : sourceGeometry
                .contains(
                  interiorPoint
                );

        if (inside) {
          sources.add(index);
        }
      } catch {}
    }
  );

  return sources;
}

function buildShapeBuilderRegionsJsts(
  elements
) {
  if (
    typeof window.jsts ===
      "undefined"
  ) {
    shapeBuilderTopologyReady =
      false;

    shapeBuilderTopologyError =
      new Error(
        "JSTS browser bundle did not load"
      );

    updateShapeBuilderTopologyStatus();
    return false;
  }

  if (!ensurePaperReady()) {
    return false;
  }

  if (
    restoreShapeBuilderTopologyCache(
      elements
    )
  ) {
    shapeBuilderTopologyBuildMs =
      0;

    return true;
  }

  const buildStartedAt =
    performance.now();

  const reader =
    new window.jsts.io
      .GeoJSONReader();

  const writer =
    new window.jsts.io
      .GeoJSONWriter();

  const polygonizer =
    new window.jsts.operation
      .polygonize
      .Polygonizer();

  const lineGeoJSON =
    shapeBuilderTopologyLineGeoJSON(
      elements
    );

  if (
    !lineGeoJSON.coordinates
      .length
  ) {
    return false;
  }

  try {
    const linework =
      reader.read(
        lineGeoJSON
      );

    /*
     * Unary union on linework performs the planar noding / duplicate-edge
     * dissolve step before polygonization. This is the same arrangement
     * pattern used in JTS-family topology workflows.
     */
    const noded =
      window.jsts.operation
        .union
        .UnaryUnionOp
        .union(
          linework
        );

    polygonizer.add(
      noded
    );

    const polygonList =
      polygonizer.getPolygons();

    const polygons = [];

    for (
      let index = 0;
      index <
        polygonList.size();
      index += 1
    ) {
      const geometry =
        polygonList.get(
          index
        );

      const geojson =
        writer.write(
          geometry
        );

      polygons.push(
        geojson
      );
    }

    shapeBuilderTopologyPolygonizedFaceCount =
      polygons.length;

    shapeBuilderTopologyFaceCount =
      polygons.length;

    console.info(
      "JSTS Shape Builder polygonized",
      {
        boundaries:
          shapeBuilderTopologyBoundaryCount,
        faces:
          shapeBuilderTopologyFaceCount
      }
    );

    const sourceGeometries =
      shapeBuilderTopologySourceGeometries(
        elements
      );

    const validSourceCount =
      sourceGeometries.filter(
        Boolean
      ).length;

    console.info(
      "JSTS Shape Builder source geometries",
      {
        requested:
          elements.length,
        valid:
          validSourceCount
      }
    );

    if (
      validSourceCount !==
      elements.length
    ) {
      throw new Error(
        `JSTS could only build ${validSourceCount} of ${elements.length} source geometries`
      );
    }

    paper.project.clear();

    const regions = [];

    polygons.forEach(
      polygon => {
        const sources =
          shapeBuilderTopologySourcesForPolygon(
            polygon,
            sourceGeometries
          );

        if (!sources.size) {
          return;
        }

        /*
         * Keep the interactive face as GeoJSON only. Paper conversion is one
         * of the more expensive parts of a build and is unnecessary for
         * hover/hit testing now that those paths use GeoJSON directly.
         */
        regions.push({
          item:
            null,
          geojson:
            polygon,
          sources,
          engine:
            "jsts"
        });
      }
    );

    console.info(
      "JSTS Shape Builder classified faces",
      {
        polygonized:
          polygons.length,
        classified:
          regions.length,
        sourceMemberships:
          regions.map(
            region =>
              [
                ...region.sources
              ]
          )
      }
    );

    if (!regions.length) {
      throw new Error(
        `JSTS polygonized ${polygons.length} faces but classified none against ${sourceGeometries.length} source geometries`
      );
    }

    shapeBuilderSources =
      [...elements];

    shapeBuilderRegions =
      regions.map(
        (region, index) => ({
          ...region,
          id:
            `builder-region-${index}`
        })
      );

    shapeBuilderTopologyFaceCount =
      shapeBuilderRegions.length;

    shapeBuilderTopologyReady =
      true;

    shapeBuilderTopologyError =
      null;

    cacheShapeBuilderTopologyRegions(
      elements,
      shapeBuilderRegions
    );

    shapeBuilderTopologyBuildMs =
      Math.round(
        (
          performance.now() -
          buildStartedAt
        ) *
        10
      ) /
      10;

    console.info(
      "JSTS Shape Builder performance",
      {
        buildMs:
          shapeBuilderTopologyBuildMs,
        projectionChecks:
          shapeBuilderTopologyTouchChecks,
        regions:
          shapeBuilderRegions.length
      }
    );

    updateShapeBuilderTopologyStatus();

    return true;
  } catch (error) {
    console.error(
      "JSTS Shape Builder failed",
      error
    );

    shapeBuilderTopologyReady =
      false;

    shapeBuilderTopologyError =
      error;

    toolStatus.textContent =
      `Shape Builder Tool • JSTS error: ${error.message || error}`;

    return false;
  }
}

function buildShapeBuilderRegions(
  elements
) {
  return buildShapeBuilderRegionsJsts(
    elements
  );
}


function shapeBuilderGeoJSONPolygonArea(
  coordinates
) {
  if (
    !Array.isArray(coordinates) ||
    coordinates.length < 4
  ) {
    return 0;
  }

  let area = 0;

  for (
    let index = 0;
    index < coordinates.length - 1;
    index += 1
  ) {
    const first =
      coordinates[index];

    const second =
      coordinates[index + 1];

    area +=
      (
        Number(first[0]) || 0
      ) *
      (
        Number(second[1]) || 0
      ) -
      (
        Number(second[0]) || 0
      ) *
      (
        Number(first[1]) || 0
      );
  }

  return area / 2;
}


function shapeBuilderNormalizeRingCoordinates(
  ring,
  epsilon = 0.02
) {
  if (
    !Array.isArray(ring) ||
    ring.length < 4
  ) {
    return ring || [];
  }

  const clean = [];

  ring.forEach(
    coordinate => {
      const point = [
        shapeBuilderTopologyRound(
          coordinate[0]
        ),
        shapeBuilderTopologyRound(
          coordinate[1]
        )
      ];

      const previous =
        clean[
          clean.length - 1
        ];

      if (
        !previous ||
        Math.hypot(
          point[0] -
            previous[0],
          point[1] -
            previous[1]
        ) >
          epsilon
      ) {
        clean.push(point);
      } else {
        /*
         * Collapse nearly-identical vertices onto one exact coordinate.
         */
        previous[0] =
          shapeBuilderTopologyRound(
            (
              previous[0] +
              point[0]
            ) /
            2
          );

        previous[1] =
          shapeBuilderTopologyRound(
            (
              previous[1] +
              point[1]
            ) /
            2
          );
      }
    }
  );

  if (clean.length < 3) {
    return [];
  }

  /*
   * Remove near-collinear middle vertices. These are a common source of
   * tiny stroke spikes after overlay/noding at intersections.
   */
  let changed = true;

  while (
    changed &&
    clean.length > 3
  ) {
    changed = false;

    for (
      let index = 0;
      index < clean.length;
      index += 1
    ) {
      const previous =
        clean[
          (
            index -
            1 +
            clean.length
          ) %
          clean.length
        ];

      const current =
        clean[index];

      const next =
        clean[
          (
            index + 1
          ) %
          clean.length
        ];

      const ax =
        current[0] -
        previous[0];

      const ay =
        current[1] -
        previous[1];

      const bx =
        next[0] -
        current[0];

      const by =
        next[1] -
        current[1];

      const cross =
        Math.abs(
          ax * by -
          ay * bx
        );

      const scale =
        Math.max(
          1,
          Math.hypot(
            ax,
            ay
          ) +
          Math.hypot(
            bx,
            by
          )
        );

      if (
        cross /
        scale <=
        1e-4
      ) {
        clean.splice(
          index,
          1
        );

        changed = true;
        break;
      }
    }
  }

  if (clean.length < 3) {
    return [];
  }

  const first =
    clean[0];

  const last =
    clean[
      clean.length - 1
    ];

  if (
    Math.hypot(
      first[0] -
        last[0],
      first[1] -
        last[1]
    ) >
      epsilon
  ) {
    clean.push([
      first[0],
      first[1]
    ]);
  } else {
    clean[
      clean.length - 1
    ] = [
      first[0],
      first[1]
    ];
  }

  return clean;
}

function shapeBuilderNormalizeGeoJSON(
  geometry
) {
  if (!geometry) {
    return null;
  }

  if (
    geometry.type ===
    "Polygon"
  ) {
    const coordinates =
      (
        geometry.coordinates ||
        []
      )
        .map(
          shapeBuilderNormalizeRingCoordinates
        )
        .filter(
          ring =>
            ring.length >= 4
        );

    if (!coordinates.length) {
      return null;
    }

    return {
      type:
        "Polygon",
      coordinates
    };
  }

  if (
    geometry.type ===
    "MultiPolygon"
  ) {
    const polygons =
      (
        geometry.coordinates ||
        []
      )
        .map(
          coordinates =>
            shapeBuilderNormalizeGeoJSON({
              type:
                "Polygon",
              coordinates
            })
        )
        .filter(Boolean);

    if (!polygons.length) {
      return null;
    }

    if (
      polygons.length === 1
    ) {
      return polygons[0];
    }

    return {
      type:
        "MultiPolygon",
      coordinates:
        polygons.map(
          polygon =>
            polygon.coordinates
        )
    };
  }

  return geometry;
}

function shapeBuilderCleanGeoJSON(
  geometry,
  minimumArea = 0.01
) {
  geometry =
    shapeBuilderNormalizeGeoJSON(
      geometry
    );

  if (!geometry) {
    return null;
  }

  if (
    geometry.type ===
    "Polygon"
  ) {
    const rings =
      geometry.coordinates ||
      [];

    if (!rings.length) {
      return null;
    }

    const exteriorArea =
      Math.abs(
        shapeBuilderGeoJSONPolygonArea(
          rings[0]
        )
      );

    if (
      exteriorArea <
      minimumArea
    ) {
      return null;
    }

    return {
      type:
        "Polygon",
      coordinates: [
        rings[0],
        ...rings
          .slice(1)
          .filter(
            ring =>
              Math.abs(
                shapeBuilderGeoJSONPolygonArea(
                  ring
                )
              ) >=
              minimumArea
          )
      ]
    };
  }

  if (
    geometry.type ===
    "MultiPolygon"
  ) {
    const polygons =
      (geometry.coordinates || [])
        .map(
          coordinates =>
            shapeBuilderCleanGeoJSON(
              {
                type:
                  "Polygon",
                coordinates
              },
              minimumArea
            )
        )
        .filter(Boolean);

    if (!polygons.length) {
      return null;
    }

    if (
      polygons.length === 1
    ) {
      return polygons[0];
    }

    return {
      type:
        "MultiPolygon",
      coordinates:
        polygons.map(
          polygon =>
            polygon.coordinates
        )
    };
  }

  return geometry;
}

function shapeBuilderSvgElementFromGeoJSON(
  geometry,
  sourceElement,
  namePrefix =
    "Compound Shape"
) {
  const cleaned =
    shapeBuilderCleanGeoJSON(
      geometry
    );

  if (!cleaned) {
    return null;
  }

  const d =
    shapeBuilderTopologyPathData(
      cleaned
    );

  if (!d) {
    return null;
  }

  /*
   * Important: emit one SVG path containing all exterior/hole subpaths.
   * The stroke is therefore applied exactly once to the final topology,
   * instead of inheriting through a Paper-exported compound hierarchy.
   */
  const element =
    document.createElementNS(
      SVG_NS,
      "path"
    );

  objectCounter += 1;

  element.dataset.object =
    "true";

  element.dataset.name =
    `${namePrefix} ${objectCounter}`;

  element.dataset.tx = 0;
  element.dataset.ty = 0;
  element.dataset.rotation = 0;
  element.dataset.scaleX = 1;
  element.dataset.scaleY = 1;
  element.dataset.hidden =
    "false";
  element.dataset.locked =
    "false";
  element.dataset.closed =
    "true";
  element.dataset.shape =
    "true";
  element.dataset.compoundShape =
    "true";
  element.dataset.shapeBuilderGeoJSON =
    "true";

  element.dataset.shapeBuilderGeometry =
    JSON.stringify(
      cleaned
    );

  element.setAttribute(
    "d",
    d
  );

  element.setAttribute(
    "fill-rule",
    "evenodd"
  );

  element.setAttribute(
    "clip-rule",
    "evenodd"
  );

  /*
   * Remove any inherited presentation from the generated geometry, then
   * apply one appearance to this single path.
   */
  applyShapeBuilderResultAppearance(
    element,
    sourceElement
  );

  return element;
}

function mergeJstsShapeBuilderGeoJSON(
  regions
) {
  if (
    !regions.length ||
    typeof window.jsts ===
      "undefined" ||
    regions.some(
      region =>
        region.engine !==
          "jsts" ||
        !region.geojson
    )
  ) {
    return null;
  }

  const reader =
    new window.jsts.io
      .GeoJSONReader();

  const writer =
    new window.jsts.io
      .GeoJSONWriter();

  try {
    const collection =
      reader.read({
        type:
          "GeometryCollection",
        geometries:
          regions.map(
            region =>
              region.geojson
          )
      });

    const united =
      window.jsts.operation
        .union
        .UnaryUnionOp
        .union(
          collection
        );

    if (!united) {
      return null;
    }

    return shapeBuilderCleanGeoJSON(
      writer.write(
        united
      )
    );
  } catch (error) {
    console.error(
      "JSTS Shape Builder GeoJSON merge failed",
      error
    );

    return null;
  }
}

function mergeJstsShapeBuilderRegions(
  regions
) {
  if (
    !regions.length ||
    typeof window.jsts ===
      "undefined" ||
    regions.some(
      region =>
        region.engine !==
          "jsts" ||
        !region.geojson
    )
  ) {
    return null;
  }

  const reader =
    new window.jsts.io
      .GeoJSONReader();

  const writer =
    new window.jsts.io
      .GeoJSONWriter();

  try {
    const collection =
      reader.read({
        type:
          "GeometryCollection",
        geometries:
          regions.map(
            region =>
              region.geojson
          )
      });

    const united =
      window.jsts.operation
        .union
        .UnaryUnionOp
        .union(
          collection
        );

    if (!united) {
      throw new Error(
        "JSTS merge union returned no geometry"
      );
    }

    const geojson =
      writer.write(
        united
      );

    const polygons =
      shapeBuilderTopologyGeoJSONPolygons(
        geojson
      );

    console.info(
      "JSTS Shape Builder merge",
      {
        selected:
          regions.length,
        outputPolygons:
          polygons.length
      }
    );

    if (!polygons.length) {
      return null;
    }

    if (
      polygons.length === 1
    ) {
      return shapeBuilderTopologyPaperItem(
        polygons[0]
      );
    }

    const compound =
      new paper.CompoundPath({
        insert: false
      });

    polygons.forEach(
      polygon => {
        const part =
          shapeBuilderTopologyPaperItem(
            polygon
          );

        if (!part) {
          return;
        }

        if (
          part instanceof paper.Path
        ) {
          compound.addChild(
            part
          );

          return;
        }

        if (
          part.children?.length
        ) {
          [
            ...part.children
          ].forEach(
            child =>
              compound.addChild(
                child.clone({
                  insert: false
                })
              )
          );
        }

        removePaperItem(
          part
        );
      }
    );

    return normalizePaperBooleanGeometry(
      compound
    );
  } catch (error) {
    console.error(
      "JSTS Shape Builder merge failed",
      error
    );

    shapeBuilderTopologyError =
      error;

    if (
      activeTool ===
      "shapeBuilder"
    ) {
      toolStatus.textContent =
        `Shape Builder Tool • JSTS merge error: ${error.message || error}`;
    }

    return null;
  }
}

function shapeBuilderTopologyPointOnSegment(
  point,
  first,
  second,
  epsilon = 1e-4
) {
  const projection =
    shapeBuilderTopologyProjectPointToSegment(
      [point.x, point.y],
      first,
      second
    );

  return (
    projection.distance <=
    epsilon
  );
}

function shapeBuilderTopologyPointInRing(
  point,
  ring
) {
  if (
    !Array.isArray(ring) ||
    ring.length < 4
  ) {
    return false;
  }

  let inside = false;

  for (
    let index = 0,
      previousIndex =
        ring.length - 1;
    index < ring.length;
    previousIndex = index++
  ) {
    const current =
      ring[index];

    const previous =
      ring[previousIndex];

    if (
      shapeBuilderTopologyPointOnSegment(
        point,
        previous,
        current
      )
    ) {
      return true;
    }

    const xi =
      Number(current[0]) || 0;

    const yi =
      Number(current[1]) || 0;

    const xj =
      Number(previous[0]) || 0;

    const yj =
      Number(previous[1]) || 0;

    const intersects =
      (
        (yi > point.y) !==
        (yj > point.y)
      ) &&
      (
        point.x <
        (
          (xj - xi) *
          (point.y - yi)
        ) /
        (
          (yj - yi) ||
          1e-12
        ) +
        xi
      );

    if (intersects) {
      inside = !inside;
    }
  }

  return inside;
}

function shapeBuilderTopologyPointInPolygon(
  point,
  geometry
) {
  if (!geometry) {
    return false;
  }

  if (
    geometry.type ===
    "Polygon"
  ) {
    const rings =
      geometry.coordinates ||
      [];

    if (
      !rings.length ||
      !shapeBuilderTopologyPointInRing(
        point,
        rings[0]
      )
    ) {
      return false;
    }

    for (
      let index = 1;
      index < rings.length;
      index += 1
    ) {
      if (
        shapeBuilderTopologyPointInRing(
          point,
          rings[index]
        )
      ) {
        return false;
      }
    }

    return true;
  }

  if (
    geometry.type ===
    "MultiPolygon"
  ) {
    return (
      geometry.coordinates ||
      []
    ).some(
      coordinates =>
        shapeBuilderTopologyPointInPolygon(
          point,
          {
            type:
              "Polygon",
            coordinates
          }
        )
    );
  }

  return false;
}

function shapeBuilderTopologyPathData(
  geometry
) {
  if (!geometry) {
    return "";
  }

  const polygonData =
    coordinates =>
      coordinates
        .map(
          ring => {
            if (
              !ring?.length
            ) {
              return "";
            }

            return (
              ring
                .map(
                  (
                    coordinate,
                    index
                  ) =>
                    `${index === 0
                      ? "M"
                      : "L"} ${shapeBuilderTopologyRound(
                        coordinate[0]
                      )} ${shapeBuilderTopologyRound(
                        coordinate[1]
                      )}`
                )
                .join(" ") +
              " Z"
            );
          }
        )
        .filter(Boolean)
        .join(" ");

  if (
    geometry.type ===
    "Polygon"
  ) {
    return polygonData(
      geometry.coordinates ||
      []
    );
  }

  if (
    geometry.type ===
    "MultiPolygon"
  ) {
    return (
      geometry.coordinates ||
      []
    )
      .map(
        polygonData
      )
      .filter(Boolean)
      .join(" ");
  }

  return "";
}

function shapeBuilderTopologyHighlightElement(
  region
) {
  const d =
    shapeBuilderTopologyPathData(
      region?.geojson
    );

  if (!d) {
    return null;
  }

  const path =
    document.createElementNS(
      SVG_NS,
      "path"
    );

  path.setAttribute(
    "d",
    d
  );

  path.setAttribute(
    "fill-rule",
    "evenodd"
  );

  path.setAttribute(
    "clip-rule",
    "evenodd"
  );

  path.dataset
    .shapeBuilderHighlight =
    "true";

  path.setAttribute(
    "pointer-events",
    "none"
  );

  return path;
}

function builderStrokeHitsRegion(
  region,
  points
) {
  const samples =
    densifyBuilderStroke(
      points,
      3
    );

  if (
    region?.engine ===
      "jsts" &&
    region.geojson
  ) {
    return samples.some(
      point =>
        shapeBuilderTopologyPointInPolygon(
          point,
          region.geojson
        )
    );
  }

  return samples.some(
    point => {
      try {
        return region.item.contains(
          new paper.Point(
            point.x,
            point.y
          )
        );
      } catch {
        return false;
      }
    }
  );
}

function clearShapeBuilderHighlights() {
  selectionOverlay
    .querySelectorAll("[data-shape-builder-highlight='true']")
    .forEach(node => node.remove());
}

function styleShapeBuilderHighlight(node, subtract = false) {
  if (!node || node.nodeType !== 1) return;

  const drawableTags = new Set([
    "path", "rect", "ellipse", "circle",
    "polygon", "polyline"
  ]);

  if (drawableTags.has(node.tagName.toLowerCase())) {
    node.setAttribute(
      "fill",
      subtract ? "#ef4444" : "#facc15"
    );
    node.setAttribute("fill-opacity", subtract ? "0.38" : "0.34");
    node.setAttribute(
      "stroke",
      subtract ? "#f87171" : "#fde047"
    );
    node.setAttribute("stroke-width", "4");
    node.setAttribute("stroke-opacity", "1");
    node.setAttribute("vector-effect", "non-scaling-stroke");
    node.setAttribute("pointer-events", "none");
  }

  [...node.children].forEach(child =>
    styleShapeBuilderHighlight(child, subtract)
  );
}

function paperRegionHighlightElement(
  region
) {
  if (
    region?.engine ===
      "jsts" &&
    region.geojson
  ) {
    const imported =
      shapeBuilderTopologyHighlightElement(
        region
      );

    if (!imported) {
      return null;
    }

    styleShapeBuilderHighlight(
      imported,
      shapeBuilderDrawing
        ? shapeBuilderSubtracting
        : shapeBuilderAltHeld
    );

    return imported;
  }

  const exported =
    region.item.exportSVG({
      asString: true,
      precision: 5
    });

  const doc =
    new DOMParser()
      .parseFromString(
        exported,
        "image/svg+xml"
      );

  let node =
    doc.documentElement;

  if (
    node.tagName
      .toLowerCase() ===
      "svg"
  ) {
    node =
      node.firstElementChild;
  }

  if (!node) {
    return null;
  }

  const imported =
    document.importNode(
      node,
      true
    );

  imported.removeAttribute(
    "id"
  );

  imported.removeAttribute(
    "style"
  );

  imported.dataset
    .shapeBuilderHighlight =
    "true";

  imported.setAttribute(
    "pointer-events",
    "none"
  );

  styleShapeBuilderHighlight(
    imported,
    shapeBuilderDrawing
      ? shapeBuilderSubtracting
      : shapeBuilderAltHeld
  );

  return imported;
}

function updateShapeBuilderHits() {
  shapeBuilderHits = shapeBuilderRegions.filter(region =>
    builderStrokeHitsRegion(region, shapeBuilderPoints)
  );
}

function findShapeBuilderRegionAtPoint(
  point
) {
  if (!shapeBuilderRegions.length) {
    return null;
  }

  for (
    let index =
      shapeBuilderRegions.length - 1;
    index >= 0;
    index -= 1
  ) {
    const region =
      shapeBuilderRegions[index];

    if (
      region?.engine ===
        "jsts" &&
      region.geojson
    ) {
      if (
        shapeBuilderTopologyPointInPolygon(
          point,
          region.geojson
        )
      ) {
        return region;
      }

      continue;
    }

    try {
      if (
        region.item.contains(
          new paper.Point(
            point.x,
            point.y
          )
        )
      ) {
        return region;
      }
    } catch {}
  }

  return null;
}

function clearShapeBuilderHover() {
  selectionOverlay
    .querySelectorAll("[data-shape-builder-hover='true']")
    .forEach(node => node.remove());
}

function drawShapeBuilderHover() {
  clearShapeBuilderHover();

  if (!shapeBuilderHoverRegion || shapeBuilderDrawing) return;

  const highlight = paperRegionHighlightElement(
    shapeBuilderHoverRegion
  );

  if (!highlight) return;

  highlight.dataset.shapeBuilderHover = "true";
  highlight.dataset.shapeBuilderHighlight = "false";

  styleShapeBuilderHighlight(
    highlight,
    shapeBuilderAltHeld
  );

  highlight.setAttribute(
    "fill-opacity",
    shapeBuilderAltHeld ? "0.24" : "0.20"
  );
  highlight.setAttribute("stroke-width", "2.5");

  selectionOverlay.appendChild(highlight);
}

function updateShapeBuilderHover(position) {
  if (activeTool !== "shapeBuilder" || shapeBuilderDrawing) {
    shapeBuilderHoverRegion = null;
    clearShapeBuilderHover();
    return;
  }

  const eligible = selectedItems.filter(isShapeBuilderEligible);

  if (eligible.length < 2) {
    shapeBuilderHoverRegion = null;
    clearShapeBuilderHover();
    return;
  }

  const regionsNeedRefresh =
    !shapeBuilderRegions.length ||
    shapeBuilderSources.length !== eligible.length ||
    shapeBuilderSources.some(
      (item, index) => item !== eligible[index]
    );

  if (regionsNeedRefresh) {
    resetShapeBuilderRegions();

    if (!buildShapeBuilderRegions(eligible)) {
      shapeBuilderHoverRegion = null;
      return;
    }
  }

  shapeBuilderHoverRegion =
    findShapeBuilderRegionAtPoint(position);

  drawShapeBuilderHover();
}

function drawShapeBuilderHighlights() {
  clearShapeBuilderHighlights();

  shapeBuilderHits.forEach(region => {
    const highlight = paperRegionHighlightElement(region);
    if (highlight) {
      selectionOverlay.appendChild(highlight);
    }
  });
}

function drawShapeBuilderStroke() {
  const oldStroke = selectionOverlay.querySelector("#shapeBuilderStroke");
  const oldHalo = selectionOverlay.querySelector("#shapeBuilderStrokeHalo");

  if (oldStroke) oldStroke.remove();
  if (oldHalo) oldHalo.remove();

  drawShapeBuilderHighlights();

  if (shapeBuilderPoints.length < 2) return;

  const d = shapeBuilderPoints
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const halo = svgEl("path", {
    id: "shapeBuilderStrokeHalo",
    d,
    fill: "none",
    stroke: "#111827",
    "stroke-width": 10,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-opacity": "0.8",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
  });

  const preview = svgEl("path", {
    id: "shapeBuilderStroke",
    d,
    fill: "none",
    stroke: shapeBuilderSubtracting ? "#f87171" : "#ffffff",
    "stroke-width": 5,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "vector-effect": "non-scaling-stroke",
    "pointer-events": "none"
  });

  selectionOverlay.appendChild(halo);
  selectionOverlay.appendChild(preview);
}

function ensurePaperReady() {
  if (paperReady) return true;

  if (typeof paper === "undefined") {
    alert("Shape Builder requires Paper.js, but the library could not be loaded.");
    return false;
  }

  paper.setup(new paper.Size(canvasWidth, canvasHeight));
  paperReady = true;
  return true;
}

function svgShapeToPaper(element) {
  const t = getTranslation(element);
  let item = null;

  if (
    (element.tagName === "rect" || element.tagName === "ellipse") &&
    Math.abs(getRotation(element)) > 0.0001
  ) {
    const clone = element.cloneNode(true);
    clone.removeAttribute("data-object");
    clone.removeAttribute("data-name");
    clone.setAttribute("transform", element.getAttribute("transform") || "");
    item = paper.project.importSVG(
      new XMLSerializer().serializeToString(clone),
      { insert: false, expandShapes: true }
    );
  } else if (element.tagName === "rect") {
    item = new paper.Path.Rectangle(
      new paper.Rectangle(
        Number(element.getAttribute("x")) + t.x,
        Number(element.getAttribute("y")) + t.y,
        Number(element.getAttribute("width")),
        Number(element.getAttribute("height"))
      )
    );
  } else if (element.tagName === "ellipse") {
    const cx = Number(element.getAttribute("cx")) + t.x;
    const cy = Number(element.getAttribute("cy")) + t.y;
    const rx = Number(element.getAttribute("rx"));
    const ry = Number(element.getAttribute("ry"));

    item = new paper.Path.Ellipse({
      rectangle: new paper.Rectangle(
        cx - rx,
        cy - ry,
        rx * 2,
        ry * 2
      )
    });
  }

  if (element.tagName === "polygon") {
    const clone = element.cloneNode(true);
    clone.removeAttribute("data-object");
    clone.removeAttribute("data-name");
    clone.setAttribute("transform", element.getAttribute("transform") || "");

    item = paper.project.importSVG(
      new XMLSerializer().serializeToString(clone),
      { insert: false, expandShapes: true }
    );
  }

  if (element.tagName === "path" && element.dataset.closed === "true") {
    const anchors = element._anchors;

    if (Math.abs(getRotation(element)) > 0.0001) {
      const clone = element.cloneNode(true);
      clone.removeAttribute("data-object");
      clone.removeAttribute("data-name");
      clone.setAttribute("transform", element.getAttribute("transform") || "");

      item = paper.project.importSVG(
        new XMLSerializer().serializeToString(clone),
        { insert: false, expandShapes: true }
      );
    } else if (anchors && anchors.length) {
      item = new paper.Path();

      anchors.forEach(anchor => {
        item.add(
          new paper.Segment(
            new paper.Point(anchor.x + t.x, anchor.y + t.y),
            new paper.Point(
              anchor.inX - anchor.x,
              anchor.inY - anchor.y
            ),
            new paper.Point(
              anchor.outX - anchor.x,
              anchor.outY - anchor.y
            )
          )
        );
      });

      item.closed = true;
    } else {
      const clone = element.cloneNode(true);
      clone.removeAttribute("data-object");
      clone.removeAttribute("data-name");
      clone.removeAttribute("data-tx");
      clone.removeAttribute("data-ty");
      clone.setAttribute("transform", `translate(${t.x} ${t.y})`);

      item = paper.project.importSVG(
        new XMLSerializer().serializeToString(clone),
        { insert: false, expandShapes: true }
      );
    }
  }

  if (element.dataset.compoundShape === "true") {
    const clone = element.cloneNode(true);
    clone.removeAttribute("data-object");
    clone.removeAttribute("data-name");
    clone.removeAttribute("data-tx");
    clone.removeAttribute("data-ty");
    clone.setAttribute("transform", `translate(${t.x} ${t.y})`);

    item = paper.project.importSVG(
      new XMLSerializer().serializeToString(clone),
      { insert: false, expandShapes: true }
    );
  }

  return item;
}

function paperPathToAnchors(item) {
  if (!item || !item.segments) return [];

  return item.segments.map(segment => {
    const point = segment.point;
    const handleIn = segment.handleIn;
    const handleOut = segment.handleOut;

    return {
      x: point.x,
      y: point.y,
      inX: point.x + handleIn.x,
      inY: point.y + handleIn.y,
      outX: point.x + handleOut.x,
      outY: point.y + handleOut.y
    };
  });
}

function applyShapeBuilderResultAppearance(element, sourceElement) {
  if (!element || !sourceElement) return;

  const attributes = [
    "fill",
    "stroke",
    "stroke-width",
    "fill-opacity",
    "stroke-opacity",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-dasharray",
    "stroke-dashoffset"
  ];

  attributes.forEach(name => {
    const value = sourceElement.getAttribute(name);

    if (value !== null && value !== "") {
      element.setAttribute(name, value);
    } else if (
      name === "stroke-dasharray" ||
      name === "stroke-dashoffset"
    ) {
      element.removeAttribute(name);
    }
  });

  if (!element.hasAttribute("fill")) {
    element.setAttribute("fill", fill.value);
  }

  if (!element.hasAttribute("stroke")) {
    element.setAttribute("stroke", stroke.value);
  }

  if (!element.hasAttribute("stroke-width")) {
    element.setAttribute("stroke-width", strokeWidth.value);
  }

  if (!element.hasAttribute("fill-opacity")) {
    element.setAttribute(
      "fill-opacity",
      Number(fillOpacity.value) / 100
    );
  }

  if (!element.hasAttribute("stroke-opacity")) {
    element.setAttribute(
      "stroke-opacity",
      Number(strokeOpacity.value) / 100
    );
  }

  element.setAttribute("vector-effect", "non-scaling-stroke");
}

function stripImportedShapeBuilderStyles(element) {
  if (!element) return;

  const styleAttributes = [
    "fill",
    "stroke",
    "stroke-width",
    "stroke-opacity",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-dasharray",
    "stroke-dashoffset",
    "opacity",
    "style",
    "vector-effect"
  ];

  /*
   * Strip style from descendants so Paper-exported child paths cannot leave
   * fragments of the original source stroke inside a merged result.
   * Geometry attributes such as d / fill-rule / clip-rule are retained.
   */
  element.querySelectorAll("*").forEach(child => {
    styleAttributes.forEach(name =>
      child.removeAttribute(name)
    );
  });
}

function paperPathToEditorElement(item, sourceElement) {
  const anchors = paperPathToAnchors(item);
  if (anchors.length < 2) return null;

  const newElement = document.createElementNS(SVG_NS, "path");

  objectCounter++;
  newElement.dataset.object = "true";
  newElement.dataset.name = `Shape ${objectCounter}`;
  newElement.dataset.tx = 0;
  newElement.dataset.ty = 0;
  newElement.dataset.rotation = 0;
  newElement.dataset.hidden = "false";
  newElement.dataset.locked = "false";
  newElement.dataset.closed = item.closed ? "true" : "false";
  newElement.dataset.shape = "true";
  newElement.dataset.editorPath = "true";

  newElement._anchors = anchors;

  applyShapeBuilderResultAppearance(
    newElement,
    sourceElement
  );

  updatePathD(newElement);
  return newElement;
}

function importPaperResultAsSvg(result, sourceElement) {
  /*
   * A connected boolean union is normally a Paper.Path.
   * Store its exact Paper segment geometry directly in _anchors so selection
   * handles and the rendered SVG always use the same coordinates.
   */
  if (result instanceof paper.Path) {
    return paperPathToEditorElement(result, sourceElement);
  }

  /*
   * A CompoundPath means the boolean result contains multiple disconnected
   * contours or holes. The current editor has a single-contour anchor model,
   * so importing it as if it were one path would corrupt vertex editing.
   *
   * Preserve the exact rendered compound geometry, but mark it non-editable
   * at the vertex level until multi-contour editing is implemented. It can
   * still be moved, filled, stroked, selected, duplicated, and exported.
   */
  if (result instanceof paper.CompoundPath) {
    const exported = result.exportSVG({
      asString: true,
      precision: 6
    });

    const doc = new DOMParser().parseFromString(
      exported,
      "image/svg+xml"
    );

    let exportedElement = doc.documentElement;

    if (exportedElement.tagName.toLowerCase() === "svg") {
      exportedElement = exportedElement.firstElementChild;
    }

    if (!exportedElement) return null;

    const newElement = document.importNode(exportedElement, true);

    objectCounter++;
    newElement.dataset.object = "true";
    newElement.dataset.name = `Compound Shape ${objectCounter}`;
    newElement.dataset.tx = 0;
    newElement.dataset.ty = 0;
    newElement.dataset.rotation = 0;
    newElement.dataset.scaleX = 1;
    newElement.dataset.scaleY = 1;
    newElement.dataset.hidden = "false";
    newElement.dataset.locked = "false";
    newElement.dataset.closed = "true";
    newElement.dataset.shape = "true";
    newElement.dataset.compoundShape = "true";

    stripImportedShapeBuilderStyles(newElement);

    applyShapeBuilderResultAppearance(
      newElement,
      sourceElement
    );

    return newElement;
  }

  return null;
}

function shapeBuilderRegionSource(region) {
  const artOrder = [...art.children];

  const candidates = [...region.sources]
    .map(index => shapeBuilderSources[index])
    .filter(Boolean);

  if (!candidates.length) {
    return shapeBuilderSources[0];
  }

  return candidates.sort(
    (a, b) => artOrder.indexOf(a) - artOrder.indexOf(b)
  )[candidates.length - 1];
}

function canonicalizePaperBooleanResult(item) {
  if (!item) return item;

  let current = normalizePaperBooleanGeometry(item);

  try {
    /*
     * A self-union is intentional: Paper re-traces the filled area instead
     * of retaining the individual touching contours that produced it.
     * This removes internal seams between merged atomic regions.
     */
    const duplicate = current.clone({ insert: false });
    normalizePaperBooleanGeometry(duplicate);

    const retraced = current.unite(
      duplicate,
      {
        insert: false,
        trace: true
      }
    );

    removePaperItem(duplicate);

    if (retraced && paperRegionIsUsable(retraced)) {
      removePaperItem(current);
      current = normalizePaperBooleanGeometry(retraced);
    } else {
      removePaperItem(retraced);
    }
  } catch {
    // Keep the valid boolean result if Paper cannot retrace a rare path.
  }

  try {
    if (typeof current.resolveCrossings === "function") {
      const resolved = current.resolveCrossings();

      if (
        resolved &&
        resolved !== current &&
        paperRegionIsUsable(resolved)
      ) {
        removePaperItem(current);
        current = normalizePaperBooleanGeometry(resolved);
      }
    }
  } catch {
    // The traced result is still usable without this cleanup pass.
  }

  try {
    if (typeof current.reduce === "function") {
      const reduced = current.reduce();

      if (
        reduced &&
        reduced !== current &&
        paperRegionIsUsable(reduced)
      ) {
        removePaperItem(current);
        current = normalizePaperBooleanGeometry(reduced);
      }
    }
  } catch {
    // Reduction is optional cleanup.
  }

  return normalizePaperBooleanGeometry(current);
}

function mergePaperRegions(regions) {
  if (!regions.length) return null;

  let result = canonicalizePaperBooleanResult(
    regions[0].item.clone({ insert: false })
  );

  for (let i = 1; i < regions.length; i++) {
    const next = result.unite(
      regions[i].item,
      {
        insert: false,
        trace: true
      }
    );

    removePaperItem(result);

    result = canonicalizePaperBooleanResult(
      next
    );
  }

  /*
   * Run one final retrace after all regions are combined. This is the
   * important step for overlapping circles: the lens/crescent boundaries
   * become one clean exterior contour, so the final stroke cannot draw an
   * old internal arc.
   */
  return canonicalizePaperBooleanResult(result);
}

function applyShapeBuilderRegions(hitRegions) {
  if (hitRegions.length < 2) return false;
  if (!shapeBuilderRegions.length || !shapeBuilderSources.length) return false;

  const hitSet = new Set(hitRegions.map(region => region.id));
  const untouched = shapeBuilderRegions.filter(
    region => !hitSet.has(region.id)
  );

  const jstsRegions =
    hitRegions.every(
      region =>
        region.engine === "jsts"
    );

  const mergedGeoJSON =
    jstsRegions
      ? mergeJstsShapeBuilderGeoJSON(
          hitRegions
        )
      : null;

  let mergedPaper =
    jstsRegions
      ? null
      : mergePaperRegions(
          hitRegions
        );

  if (!jstsRegions) {
    mergedPaper =
      canonicalizePaperBooleanResult(
        mergedPaper
      );

    if (
      !paperRegionIsUsable(
        mergedPaper
      )
    ) {
      removePaperItem(
        mergedPaper
      );
      return false;
    }
  }

  if (
    jstsRegions &&
    !mergedGeoJSON
  ) {
    return false;
  }

  const originalSources = [...shapeBuilderSources];
  const artOrder = [...art.children];
  const highestSource = originalSources
    .slice()
    .sort(
      (a, b) => artOrder.indexOf(a) - artOrder.indexOf(b)
    )
    .at(-1);

  const insertionPoint = highestSource?.nextSibling || null;
  const outputElements = [];

  untouched.forEach(
    region => {
      const source =
        shapeBuilderRegionSource(
          region
        );

      const element =
        region.engine ===
          "jsts" &&
        region.geojson
          ? shapeBuilderSvgElementFromGeoJSON(
              region.geojson,
              source
            )
          : (
              region.item
                ? importPaperResultAsSvg(
                    region.item,
                    source
                  )
                : null
            );

      if (element) {
        outputElements.push(
          element
        );
      }
    }
  );

  const mergedSource = shapeBuilderRegionSource({
    sources: new Set(
      hitRegions.flatMap(region => [...region.sources])
    )
  });

  const mergedElement =
    jstsRegions
      ? shapeBuilderSvgElementFromGeoJSON(
          mergedGeoJSON,
          mergedSource,
          "Shape Builder"
        )
      : importPaperResultAsSvg(
          mergedPaper,
          mergedSource
        );

  if (!mergedElement) {
    removePaperItem(
      mergedPaper
    );
    return false;
  }

  outputElements.push(mergedElement);

  originalSources.forEach(source => {
    removeGradientDefinition?.(source);
    source.remove();
  });

  outputElements.forEach(element => {
    if (insertionPoint && insertionPoint.parentNode === art) {
      art.insertBefore(element, insertionPoint);
    } else {
      art.appendChild(element);
    }
  });

  if (mergedPaper) {
    removePaperItem(
      mergedPaper
    );
  }

  /*
   * Keep the whole rebuilt partition selected after a merge. The merged
   * result stays the primary selection, while untouched regions remain
   * selected too, so the user can immediately run Shape Builder again.
   */
  setSelection(
    outputElements,
    mergedElement
  );

  renderLayers();
  recordHistory({ label: "Shape Builder Merge", detail: "Selected regions merged" });

  return true;
}


function subtractShapeBuilderRegions(hitRegions) {
  if (!hitRegions.length) return false;
  if (!shapeBuilderRegions.length || !shapeBuilderSources.length) return false;

  const hitSet = new Set(hitRegions.map(region => region.id));
  const remainingRegions = shapeBuilderRegions.filter(
    region => !hitSet.has(region.id)
  );

  const originalSources = [...shapeBuilderSources];
  const artOrder = [...art.children];
  const highestSource = originalSources
    .slice()
    .sort(
      (a, b) => artOrder.indexOf(a) - artOrder.indexOf(b)
    )
    .at(-1);

  const insertionPoint = highestSource?.nextSibling || null;
  const outputElements = [];

  remainingRegions.forEach(
    region => {
      const source =
        shapeBuilderRegionSource(
          region
        );

      const element =
        region.engine ===
          "jsts" &&
        region.geojson
          ? shapeBuilderSvgElementFromGeoJSON(
              region.geojson,
              source
            )
          : (
              region.item
                ? importPaperResultAsSvg(
                    region.item,
                    source
                  )
                : null
            );

      if (element) {
        outputElements.push(
          element
        );
      }
    }
  );

  originalSources.forEach(source => {
    removeGradientDefinition?.(source);
    source.remove();
  });

  outputElements.forEach(element => {
    if (insertionPoint && insertionPoint.parentNode === art) {
      art.insertBefore(element, insertionPoint);
    } else {
      art.appendChild(element);
    }
  });

  if (outputElements.length) {
    setSelection(
      outputElements,
      outputElements[outputElements.length - 1]
    );
  } else {
    deselect();
  }

  renderLayers();
  recordHistory({ label: "Shape Builder Subtract", detail: "Selected regions removed" });

  return true;
}


function pathfinderEligibleSelection() {
  return selectedItems.filter(
    element =>
      isLayerInteractive(element) &&
      isShapeBuilderEligible(element)
  );
}

function pathfinderSourceOrder(elements) {
  const order = [...art.children];

  return elements
    .slice()
    .sort(
      (a, b) =>
        order.indexOf(a) -
        order.indexOf(b)
    );
}

function pathfinderPaperItemForElement(element) {
  if (!element) return null;

  try {
    /*
     * Reuse the exact same SVG → Paper.js converter as Shape Builder.
     * It already handles native rectangles, ellipses, polygons, closed
     * editor paths, rotated shapes, and compound shapes.
     */
    return normalizePaperBooleanGeometry(
      svgShapeToPaper(element)
    );
  } catch (error) {
    console.error("Pathfinder import failed", error);
    return null;
  }
}

function pathfinderCleanupPaperItems(items) {
  items.forEach(item => {
    try {
      item?.remove?.();
    } catch {
      // Ignore cleanup failures.
    }
  });
}

function pathfinderBooleanResult(items, operation) {
  if (!items.length) return null;

  let result =
    items[0].clone({
      insert: false
    });

  for (
    let index = 1;
    index < items.length;
    index += 1
  ) {
    const item = items[index];
    let next = null;

    if (operation === "union") {
      next = result.unite(
        item,
        { insert: false }
      );
    } else if (
      operation === "intersect"
    ) {
      next = result.intersect(
        item,
        { insert: false }
      );
    } else if (
      operation ===
      "subtract-front"
    ) {
      next = result.subtract(
        item,
        { insert: false }
      );
    } else if (
      operation === "exclude"
    ) {
      next = result.exclude(
        item,
        { insert: false }
      );
    }

    removePaperItem(result);

    if (!next) {
      return null;
    }

    result = next;
  }

  return canonicalizePaperBooleanResult(
    result
  );
}

function pathfinderFlattenPaperResult(result) {
  if (!result) return [];

  if (
    result instanceof paper.CompoundPath &&
    result.children?.length
  ) {
    const children =
      result.children
        .slice()
        .map(child =>
          child.clone({
            insert: false
          })
        );

    removePaperItem(result);
    return children;
  }

  return [result];
}

function pathfinderDividePair(backItem, frontItem) {
  const pieces = [];

  const operations = [
    () =>
      backItem.subtract(
        frontItem,
        { insert: false }
      ),
    () =>
      backItem.intersect(
        frontItem,
        { insert: false }
      ),
    () =>
      frontItem.subtract(
        backItem,
        { insert: false }
      ),
  ];

  operations.forEach(makeResult => {
    let result = null;

    try {
      result =
        canonicalizePaperBooleanResult(
          makeResult()
        );
    } catch {
      result = null;
    }

    if (
      result &&
      paperRegionIsUsable(result)
    ) {
      pieces.push(
        ...pathfinderFlattenPaperResult(
          result
        )
      );
    } else {
      removePaperItem(result);
    }
  });

  return pieces;
}

function pathfinderDivideResults(items) {
  if (items.length < 2) {
    return [];
  }

  let pieces =
    pathfinderDividePair(
      items[0],
      items[1]
    );

  for (
    let index = 2;
    index < items.length;
    index += 1
  ) {
    const cutter =
      items[index];

    const nextPieces = [];

    pieces.forEach(piece => {
      nextPieces.push(
        ...pathfinderDividePair(
          piece,
          cutter
        )
      );

      removePaperItem(piece);
    });

    pieces = nextPieces;
  }

  return pieces;
}

function pathfinderImportPaperResult(
  result,
  sourceElement
) {
  if (!result) return null;

  const normalized =
    canonicalizePaperBooleanResult(
      result
    );

  if (
    !normalized ||
    !paperRegionIsUsable(normalized)
  ) {
    removePaperItem(normalized);
    return null;
  }

  const element =
    importPaperResultAsSvg(
      normalized,
      sourceElement
    );

  removePaperItem(normalized);

  return element;
}

function runPathfinder(operation) {
  const sources =
    pathfinderSourceOrder(
      pathfinderEligibleSelection()
    );

  if (sources.length < 2) {
    toolStatus.textContent =
      "Select two or more compatible vector shapes";
    updatePathfinderControls();
    return;
  }

  if (!ensurePaperReady()) {
    toolStatus.textContent =
      "Pathfinder engine could not be initialized";
    return;
  }

  /*
   * Pathfinder uses detached Paper items, but clearing first avoids stale
   * Shape Builder geometry affecting later boolean operations.
   */
  paper.project.clear();

  const paperItems =
    sources
      .map(
        pathfinderPaperItemForElement
      )
      .filter(Boolean);

  if (
    paperItems.length !==
    sources.length
  ) {
    pathfinderCleanupPaperItems(
      paperItems
    );

    toolStatus.textContent =
      "Pathfinder could not convert the selected vector geometry";
    return;
  }

  const order = [...art.children];
  const topSource =
    sources
      .slice()
      .sort(
        (a, b) =>
          order.indexOf(a) -
          order.indexOf(b)
      )
      .at(-1);

  const insertionPoint =
    topSource?.nextSibling ||
    null;

  const appearanceSource =
    operation === "subtract-front"
      ? sources[0]
      : topSource || sources[0];

  const outputElements = [];

  try {
    if (operation === "divide") {
      const pieces =
        pathfinderDivideResults(
          paperItems
        );

      pieces.forEach(piece => {
        const element =
          pathfinderImportPaperResult(
            piece,
            appearanceSource
          );

        if (element) {
          outputElements.push(
            element
          );
        }
      });
    } else {
      const result =
        pathfinderBooleanResult(
          paperItems,
          operation
        );

      const element =
        pathfinderImportPaperResult(
          result,
          appearanceSource
        );

      if (element) {
        outputElements.push(
          element
        );
      }
    }
  } catch (error) {
    console.error(
      "Pathfinder operation failed",
      error
    );
  } finally {
    pathfinderCleanupPaperItems(
      paperItems
    );
  }

  if (!outputElements.length) {
    toolStatus.textContent =
      "Pathfinder produced no visible result";
    return;
  }

  sources.forEach(source => {
    removeGradientDefinition?.(
      source
    );

    source.remove();
  });

  outputElements.forEach(element => {
    if (
      insertionPoint &&
      insertionPoint.parentNode === art
    ) {
      art.insertBefore(
        element,
        insertionPoint
      );
    } else {
      art.appendChild(element);
    }
  });

  setSelection(
    outputElements,
    outputElements[
      outputElements.length - 1
    ]
  );

  renderLayers();
  drawSelection();
  updatePropertyControls();

  const labels = {
    union: "Pathfinder Union",
    "subtract-front":
      "Pathfinder Subtract Front",
    intersect:
      "Pathfinder Intersect",
    exclude:
      "Pathfinder Exclude",
    divide:
      "Pathfinder Divide"
  };

  const details = {
    union:
      "Selected shapes combined",
    "subtract-front":
      "Front shapes removed from back shape",
    intersect:
      "Only overlapping regions kept",
    exclude:
      "Overlapping regions excluded",
    divide:
      `${outputElements.length} divided region${outputElements.length === 1 ? "" : "s"} created`
  };

  recordHistory({
    label:
      labels[operation] ||
      "Pathfinder",
    detail:
      details[operation] ||
      "Boolean operation applied"
  });

  toolStatus.textContent =
    labels[operation] ||
    "Pathfinder complete";

  updatePathfinderControls();
}

function updatePathfinderControls() {
  const eligible =
    pathfinderEligibleSelection();

  const enabled =
    eligible.length >= 2 &&
    eligible.length ===
      selectedItems.length;

  document
    .querySelectorAll(
      "[data-pathfinder]"
    )
    .forEach(button => {
      button.disabled = !enabled;
    });

  if (!pathfinderHint) return;

  if (selectedItems.length < 2) {
    pathfinderHint.textContent =
      "Select two or more compatible vector shapes.";
  } else if (
    eligible.length !==
    selectedItems.length
  ) {
    pathfinderHint.textContent =
      "Some selected objects are not compatible with Pathfinder.";
  } else {
    pathfinderHint.textContent =
      `${eligible.length} shapes selected — choose an operation.`;
  }
}

document
  .querySelectorAll("[data-pathfinder]")
  .forEach(button => {
    button.addEventListener(
      "click",
      () => {
        runPathfinder(
          button.dataset.pathfinder
        );
      }
    );
  });

function resetShapeBuilderRegions() {
  shapeBuilderRegions.forEach(
    region => {
      if (region.item) {
        removePaperItem(
          region.item
        );
      }
    }
  );

  shapeBuilderRegions = [];
  shapeBuilderSources = [];
  shapeBuilderSubtracting = false;
  shapeBuilderHoverRegion = null;

  if (paperReady) {
    paper.project.clear();
  }
}

function finishShapeBuilderStroke() {
  if (!shapeBuilderDrawing) return;

  shapeBuilderDrawing = false;
  updateShapeBuilderHits();

  const hitRegions = [...shapeBuilderHits];

  shapeBuilderPoints = [];
  shapeBuilderHits = [];

  if (shapeBuilderSubtracting) {
    if (hitRegions.length >= 1) {
      subtractShapeBuilderRegions(hitRegions);
    } else {
      drawSelection();
    }
  } else if (hitRegions.length >= 2) {
    applyShapeBuilderRegions(hitRegions);
  } else {
    drawSelection();
  }

  resetShapeBuilderRegions();
}


function updateShapeBuilderSubtractCursor(event = null) {
  const existing = document.querySelector(
    "#shapeBuilderSubtractCursor"
  );

  if (
    activeTool !== "shapeBuilder" ||
    !shapeBuilderAltHeld ||
    !event
  ) {
    existing?.remove();
    return;
  }

  let badge = existing;

  if (!badge) {
    badge = document.createElement("div");
    badge.id = "shapeBuilderSubtractCursor";
    badge.className = "shape-builder-subtract-cursor";
    badge.textContent = "−";
    document.body.appendChild(badge);
  }

  badge.style.left = `${event.clientX + 15}px`;
  badge.style.top = `${event.clientY + 15}px`;
}


function freeDrawSmoothingAmount() {
  return Math.max(
    0,
    Math.min(
      100,
      Number(
        freeDrawSmoothing?.value ??
        55
      )
    )
  );
}

function updateFreeDrawSmoothingLabel() {
  if (!freeDrawSmoothingValue) {
    return;
  }

  freeDrawSmoothingValue.textContent =
    `${Math.round(
      freeDrawSmoothingAmount()
    )}%`;
}

function initializeFreeDrawSmoothing() {
  let stored = 55;

  try {
    const candidate =
      Number(
        localStorage.getItem(
          FREE_DRAW_SMOOTHING_KEY
        )
      );

    if (
      Number.isFinite(candidate)
    ) {
      stored =
        Math.max(
          0,
          Math.min(
            100,
            candidate
          )
        );
    }
  } catch {}

  if (freeDrawSmoothing) {
    freeDrawSmoothing.value =
      String(stored);
  }

  updateFreeDrawSmoothingLabel();
}

function squaredDistanceToSegment(
  point,
  start,
  end
) {
  const vx =
    end.x - start.x;

  const vy =
    end.y - start.y;

  const lengthSquared =
    vx * vx +
    vy * vy;

  if (lengthSquared <= 1e-12) {
    const dx =
      point.x - start.x;

    const dy =
      point.y - start.y;

    return dx * dx + dy * dy;
  }

  let t =
    (
      (
        point.x - start.x
      ) * vx +
      (
        point.y - start.y
      ) * vy
    ) /
    lengthSquared;

  t =
    Math.max(
      0,
      Math.min(1, t)
    );

  const px =
    start.x + vx * t;

  const py =
    start.y + vy * t;

  const dx =
    point.x - px;

  const dy =
    point.y - py;

  return dx * dx + dy * dy;
}

function simplifyFreeDrawPoints(
  points,
  tolerance
) {
  if (
    !Array.isArray(points) ||
    points.length <= 2 ||
    tolerance <= 0
  ) {
    return [...points];
  }

  const toleranceSquared =
    tolerance * tolerance;

  function simplifyRange(
    startIndex,
    endIndex,
    output
  ) {
    let maxDistance = 0;
    let splitIndex = -1;

    const start =
      points[startIndex];

    const end =
      points[endIndex];

    for (
      let index =
        startIndex + 1;
      index < endIndex;
      index += 1
    ) {
      const distance =
        squaredDistanceToSegment(
          points[index],
          start,
          end
        );

      if (
        distance >
        maxDistance
      ) {
        maxDistance =
          distance;
        splitIndex =
          index;
      }
    }

    if (
      splitIndex !== -1 &&
      maxDistance >
        toleranceSquared
    ) {
      simplifyRange(
        startIndex,
        splitIndex,
        output
      );

      output.pop();

      simplifyRange(
        splitIndex,
        endIndex,
        output
      );
    } else {
      output.push(
        start,
        end
      );
    }
  }

  const output = [];

  simplifyRange(
    0,
    points.length - 1,
    output
  );

  return output.filter(
    (
      point,
      index,
      values
    ) =>
      index === 0 ||
      point.x !==
        values[index - 1].x ||
      point.y !==
        values[index - 1].y
  );
}

function freeDrawPreviewD(
  points
) {
  if (!points.length) {
    return "";
  }

  let d =
    `M ${points[0].x} ${points[0].y}`;

  for (
    let index = 1;
    index < points.length;
    index += 1
  ) {
    d +=
      ` L ${points[index].x} ${points[index].y}`;
  }

  return d;
}

function freeDrawAnchorsFromPoints(
  points,
  smoothing
) {
  if (!points.length) {
    return [];
  }

  if (points.length === 1) {
    const point =
      points[0];

    return [{
      x: point.x,
      y: point.y,
      inX: point.x,
      inY: point.y,
      outX: point.x,
      outY: point.y,
      handleMode:
        "corner"
    }];
  }

  const smoothStrength =
    Math.max(
      0,
      Math.min(
        1,
        smoothing / 100
      )
    );

  return points.map(
    (
      point,
      index
    ) => {
      if (
        smoothStrength <=
          0.001 ||
        index === 0 ||
        index ===
          points.length - 1
      ) {
        return {
          x: point.x,
          y: point.y,
          inX: point.x,
          inY: point.y,
          outX: point.x,
          outY: point.y,
          handleMode:
            "corner"
        };
      }

      const previous =
        points[index - 1];

      const next =
        points[index + 1];

      const tension =
        (
          0.12 +
          smoothStrength *
            0.12
        );

      const tangentX =
        (
          next.x -
          previous.x
        ) *
        tension;

      const tangentY =
        (
          next.y -
          previous.y
        ) *
        tension;

      return {
        x: point.x,
        y: point.y,
        inX:
          point.x -
          tangentX,
        inY:
          point.y -
          tangentY,
        outX:
          point.x +
          tangentX,
        outY:
          point.y +
          tangentY,
        handleMode:
          "smooth"
      };
    }
  );
}


function freeDrawShapeDetectionEnabled() {
  return Boolean(
    freeDrawShapeDetection?.checked
  );
}

function initializeFreeDrawShapeDetection() {
  let enabled = true;

  try {
    const stored =
      localStorage.getItem(
        FREE_DRAW_SHAPE_DETECTION_KEY
      );

    if (stored !== null) {
      enabled =
        stored !== "false";
    }
  } catch {}

  if (freeDrawShapeDetection) {
    freeDrawShapeDetection.checked =
      enabled;
  }
}

function freeDrawBounds(
  points
) {
  const xs =
    points.map(
      point => point.x
    );

  const ys =
    points.map(
      point => point.y
    );

  const left =
    Math.min(...xs);

  const right =
    Math.max(...xs);

  const top =
    Math.min(...ys);

  const bottom =
    Math.max(...ys);

  return {
    left,
    right,
    top,
    bottom,
    width:
      right - left,
    height:
      bottom - top,
    centerX:
      (left + right) / 2,
    centerY:
      (top + bottom) / 2
  };
}

function freeDrawPolylineLength(
  points
) {
  let total = 0;

  for (
    let index = 1;
    index < points.length;
    index += 1
  ) {
    total +=
      Math.hypot(
        points[index].x -
          points[index - 1].x,
        points[index].y -
          points[index - 1].y
      );
  }

  return total;
}

function freeDrawClosedEnough(
  points,
  bounds
) {
  if (
    points.length < 4
  ) {
    return false;
  }

  const diagonal =
    Math.hypot(
      bounds.width,
      bounds.height
    );

  if (diagonal < 4) {
    return false;
  }

  return (
    Math.hypot(
      points[0].x -
        points[
          points.length - 1
        ].x,
      points[0].y -
        points[
          points.length - 1
        ].y
    ) <=
    Math.max(
      8 /
        Math.max(
          zoom,
          0.05
        ),
      diagonal * 0.18
    )
  );
}

function freeDrawPointLineDistance(
  point,
  start,
  end
) {
  return Math.sqrt(
    squaredDistanceToSegment(
      point,
      start,
      end
    )
  );
}

function detectFreeDrawLine(
  points,
  bounds
) {
  const start =
    points[0];

  const end =
    points[
      points.length - 1
    ];

  const chord =
    Math.hypot(
      end.x - start.x,
      end.y - start.y
    );

  if (chord < 8) {
    return null;
  }

  const pathLength =
    freeDrawPolylineLength(
      points
    );

  if (
    pathLength <= 0 ||
    chord / pathLength <
      0.9
  ) {
    return null;
  }

  let maximumDistance = 0;

  points.forEach(
    point => {
      maximumDistance =
        Math.max(
          maximumDistance,
          freeDrawPointLineDistance(
            point,
            start,
            end
          )
        );
    }
  );

  const tolerance =
    Math.max(
      4 /
        Math.max(
          zoom,
          0.05
        ),
      chord * 0.06
    );

  if (
    maximumDistance >
    tolerance
  ) {
    return null;
  }

  return {
    type: "line",
    confidence:
      1 -
      Math.min(
        1,
        maximumDistance /
          Math.max(
            tolerance,
            0.001
          )
      ) *
      0.35,
    start,
    end
  };
}

function freeDrawPolygonVertices(
  points,
  tolerance
) {
  let working =
    [...points];

  if (
    working.length > 2 &&
    Math.hypot(
      working[0].x -
        working[
          working.length - 1
        ].x,
      working[0].y -
        working[
          working.length - 1
        ].y
    ) <
    tolerance * 2
  ) {
    working =
      working.slice(
        0,
        -1
      );
  }

  if (
    working.length < 3
  ) {
    return [];
  }

  const closed =
    [
      ...working,
      working[0]
    ];

  const simplified =
    simplifyFreeDrawPoints(
      closed,
      tolerance
    );

  const vertices =
    simplified.slice(
      0,
      -1
    );

  return vertices.filter(
    (
      point,
      index
    ) =>
      index === 0 ||
      Math.hypot(
        point.x -
          vertices[
            index - 1
          ].x,
        point.y -
          vertices[
            index - 1
          ].y
      ) >
      tolerance * 0.75
  );
}

function freeDrawPolygonRegularity(
  vertices
) {
  if (
    vertices.length < 3
  ) {
    return {
      sideVariation: 1,
      angleVariation: 1
    };
  }

  const sideLengths = [];
  const angles = [];

  for (
    let index = 0;
    index < vertices.length;
    index += 1
  ) {
    const previous =
      vertices[
        (
          index -
          1 +
          vertices.length
        ) %
        vertices.length
      ];

    const current =
      vertices[index];

    const next =
      vertices[
        (
          index + 1
        ) %
        vertices.length
      ];

    sideLengths.push(
      Math.hypot(
        next.x -
          current.x,
        next.y -
          current.y
      )
    );

    const ax =
      previous.x -
      current.x;

    const ay =
      previous.y -
      current.y;

    const bx =
      next.x -
      current.x;

    const by =
      next.y -
      current.y;

    const denominator =
      Math.max(
        1e-9,
        Math.hypot(ax, ay) *
          Math.hypot(bx, by)
      );

    const cosine =
      Math.max(
        -1,
        Math.min(
          1,
          (
            ax * bx +
            ay * by
          ) /
          denominator
        )
      );

    angles.push(
      Math.acos(cosine)
    );
  }

  const meanSide =
    sideLengths.reduce(
      (sum, value) =>
        sum + value,
      0
    ) /
    sideLengths.length;

  const meanAngle =
    angles.reduce(
      (sum, value) =>
        sum + value,
      0
    ) /
    angles.length;

  const sideVariation =
    Math.sqrt(
      sideLengths.reduce(
        (
          sum,
          value
        ) =>
          sum +
          (
            value -
            meanSide
          ) ** 2,
        0
      ) /
      sideLengths.length
    ) /
    Math.max(
      meanSide,
      1e-9
    );

  const angleVariation =
    Math.sqrt(
      angles.reduce(
        (
          sum,
          value
        ) =>
          sum +
          (
            value -
            meanAngle
          ) ** 2,
        0
      ) /
      angles.length
    ) /
    Math.max(
      meanAngle,
      1e-9
    );

  return {
    sideVariation,
    angleVariation
  };
}

function freeDrawEllipseError(
  points,
  bounds
) {
  const rx =
    bounds.width / 2;

  const ry =
    bounds.height / 2;

  if (
    rx < 3 ||
    ry < 3
  ) {
    return Infinity;
  }

  let total = 0;

  points.forEach(
    point => {
      const nx =
        (
          point.x -
          bounds.centerX
        ) /
        rx;

      const ny =
        (
          point.y -
          bounds.centerY
        ) /
        ry;

      total +=
        Math.abs(
          Math.hypot(
            nx,
            ny
          ) -
          1
        );
    }
  );

  return (
    total /
    points.length
  );
}

function detectFreeDrawClosedShape(
  points,
  bounds
) {
  if (
    !freeDrawClosedEnough(
      points,
      bounds
    )
  ) {
    return null;
  }

  const diagonal =
    Math.hypot(
      bounds.width,
      bounds.height
    );

  const polygonTolerance =
    Math.max(
      5 /
        Math.max(
          zoom,
          0.05
        ),
      diagonal * 0.035
    );

  const vertices =
    freeDrawPolygonVertices(
      points,
      polygonTolerance
    );

  const ellipseError =
    freeDrawEllipseError(
      points,
      bounds
    );

  const aspect =
    bounds.width /
    Math.max(
      bounds.height,
      1e-9
    );

  const nearCircle =
    aspect >= 0.8 &&
    aspect <= 1.25;

  /*
   * Prefer geometric polygons when the simplification leaves a small,
   * meaningful vertex count. Otherwise a low radial error means ellipse.
   */
  if (
    vertices.length >= 3 &&
    vertices.length <= 8
  ) {
    const regularity =
      freeDrawPolygonRegularity(
        vertices
      );

    if (
      vertices.length === 3 &&
      regularity.angleVariation <
        0.34
    ) {
      return {
        type:
          "triangle",
        confidence:
          0.88,
        vertices
      };
    }

    if (
      vertices.length === 4
    ) {
      const xs =
        vertices.map(
          vertex => vertex.x
        );

      const ys =
        vertices.map(
          vertex => vertex.y
        );

      const vertexBounds = {
        left:
          Math.min(...xs),
        right:
          Math.max(...xs),
        top:
          Math.min(...ys),
        bottom:
          Math.max(...ys)
      };

      const width =
        vertexBounds.right -
        vertexBounds.left;

      const height =
        vertexBounds.bottom -
        vertexBounds.top;

      const squareish =
        width /
          Math.max(
            height,
            1e-9
          ) >=
          0.8 &&
        width /
          Math.max(
            height,
            1e-9
          ) <=
          1.25;

      if (
        regularity.angleVariation <
          0.24
      ) {
        return {
          type:
            squareish
              ? "square"
              : "rectangle",
          confidence:
            0.9,
          vertices
        };
      }
    }

    if (
      vertices.length >= 5 &&
      regularity.sideVariation <
        0.24 &&
      regularity.angleVariation <
        0.22
    ) {
      return {
        type:
          "polygon",
        sides:
          vertices.length,
        confidence:
          0.86,
        vertices
      };
    }
  }

  if (
    ellipseError <
    0.16
  ) {
    return {
      type:
        nearCircle
          ? "circle"
          : "ellipse",
      confidence:
        Math.max(
          0.78,
          1 -
            ellipseError
        ),
      bounds
    };
  }

  return null;
}

function detectFreeDrawShape(
  points
) {
  if (
    !freeDrawShapeDetectionEnabled() ||
    !Array.isArray(points) ||
    points.length < 3
  ) {
    return null;
  }

  const bounds =
    freeDrawBounds(
      points
    );

  const line =
    detectFreeDrawLine(
      points,
      bounds
    );

  if (line) {
    return line;
  }

  return (
    detectFreeDrawClosedShape(
      points,
      bounds
    )
  );
}

function freeDrawDetectedShapeElement(
  detection,
  sourcePoints
) {
  if (!detection) {
    return null;
  }

  const sourceBounds =
    freeDrawBounds(
      sourcePoints
    );

  if (
    detection.type ===
    "line"
  ) {
    const line =
      createBaseElement(
        "line"
      );

    line.setAttribute(
      "x1",
      detection.start.x
    );

    line.setAttribute(
      "y1",
      detection.start.y
    );

    line.setAttribute(
      "x2",
      detection.end.x
    );

    line.setAttribute(
      "y2",
      detection.end.y
    );

    line.setAttribute(
      "fill",
      "none"
    );

    line.dataset.shapeType =
      "line";

    return line;
  }

  if (
    detection.type ===
      "circle" ||
    detection.type ===
      "ellipse"
  ) {
    const ellipse =
      createBaseElement(
        "ellipse"
      );

    ellipse.setAttribute(
      "cx",
      sourceBounds.centerX
    );

    ellipse.setAttribute(
      "cy",
      sourceBounds.centerY
    );

    ellipse.setAttribute(
      "rx",
      sourceBounds.width / 2
    );

    ellipse.setAttribute(
      "ry",
      sourceBounds.height / 2
    );

    ellipse.setAttribute(
      "fill",
      "none"
    );

    ellipse.dataset.shapeType =
      detection.type;

    return ellipse;
  }

  if (
    detection.type ===
      "rectangle" ||
    detection.type ===
      "square"
  ) {
    const rect =
      createBaseElement(
        "rect"
      );

    rect.setAttribute(
      "x",
      sourceBounds.left
    );

    rect.setAttribute(
      "y",
      sourceBounds.top
    );

    rect.setAttribute(
      "width",
      sourceBounds.width
    );

    rect.setAttribute(
      "height",
      sourceBounds.height
    );

    rect.setAttribute(
      "fill",
      "none"
    );

    rect.dataset.shapeType =
      detection.type;

    return rect;
  }

  if (
    detection.type ===
      "triangle" ||
    detection.type ===
      "polygon"
  ) {
    const polygon =
      createBaseElement(
        "polygon"
      );

    const sides =
      detection.type ===
        "triangle"
        ? 3
        : detection.sides;

    polygon.dataset.shapeType =
      detection.type ===
        "triangle"
        ? "triangle"
        : "ngon";

    if (
      detection.type ===
      "polygon"
    ) {
      polygon.dataset.polygonSides =
        String(sides);
    }

    polygon.setAttribute(
      "points",
      regularPolygonPoints(
        sourceBounds.centerX,
        sourceBounds.centerY,
        sourceBounds.width / 2,
        sourceBounds.height / 2,
        sides,
        -90
      )
    );

    polygon.setAttribute(
      "fill",
      "none"
    );

    return polygon;
  }

  return null;
}


function beginFreeDrawStroke(
  point,
  pointerId
) {
  deselect();
  clearSnapGuides();

  freeDrawPointerId =
    pointerId;

  freeDrawPoints = [{
    x: point.x,
    y: point.y
  }];

  freeDrawPreview =
    svgEl(
      "path",
      {
        id:
          "freeDrawPreview",
        d:
          `M ${point.x} ${point.y}`,
        fill:
          "none",
        stroke:
          stroke.value ||
          DEFAULT_SHAPE_STROKE,
        "stroke-width":
          Math.max(
            0.1,
            Number(
              strokeWidth.value ||
              1
            )
          ),
        "stroke-linecap":
          strokeCap?.value ||
          "round",
        "stroke-linejoin":
          strokeJoin?.value ||
          "round",
        opacity:
          "0.82",
        class:
          "free-draw-preview",
        "pointer-events":
          "none"
      }
    );

  selectionOverlay
    .appendChild(
      freeDrawPreview
    );

  toolStatus.textContent =
    "Free Draw: drawing…";
}

function updateFreeDrawStroke(
  point
) {
  if (
    freeDrawPointerId === null ||
    !freeDrawPreview
  ) {
    return;
  }

  const last =
    freeDrawPoints[
      freeDrawPoints.length - 1
    ];

  const minimumDistance =
    1.5 /
    Math.max(
      zoom,
      0.05
    );

  if (
    last &&
    Math.hypot(
      point.x - last.x,
      point.y - last.y
    ) <
    minimumDistance
  ) {
    return;
  }

  freeDrawPoints.push({
    x: point.x,
    y: point.y
  });

  freeDrawPreview
    .setAttribute(
      "d",
      freeDrawPreviewD(
        freeDrawPoints
      )
    );
}

function cancelFreeDrawStroke() {
  freeDrawPreview?.remove();
  freeDrawPreview = null;
  freeDrawPoints = [];
  freeDrawPointerId = null;
}

function finishFreeDrawStroke() {
  if (
    freeDrawPointerId === null
  ) {
    return null;
  }

  const sourcePoints =
    [...freeDrawPoints];

  cancelFreeDrawStroke();

  if (
    sourcePoints.length < 2
  ) {
    toolStatus.textContent =
      "Free Draw: drag to draw";
    return null;
  }

  const smoothing =
    freeDrawSmoothingAmount();

  const detection =
    detectFreeDrawShape(
      sourcePoints
    );

  if (
    detection &&
    detection.confidence >=
      0.78
  ) {
    const detectedShape =
      freeDrawDetectedShapeElement(
        detection,
        sourcePoints
      );

    if (detectedShape) {
      detectedShape.dataset.freeDrawDetected =
        detection.type;

      art.appendChild(
        detectedShape
      );

      setSelection(
        [detectedShape],
        detectedShape
      );

      renderLayers();

      recordHistory({
        label:
          "Free Draw Shape Detected",
        detail:
          `${capitalize(detection.type)} detected and replaced`
      });

      toolStatus.textContent =
        `Free Draw: detected ${detection.type}`;

      return detectedShape;
    }
  }

  /*
   * Map 0–100 smoothing to an RDP simplification tolerance. Zoom adjustment
   * keeps the visual behavior reasonably consistent at different zoom levels.
   */
  const tolerance =
    (
      smoothing /
      100
    ) *
    (
      8 /
      Math.max(
        zoom,
        0.05
      )
    );

  const simplified =
    simplifyFreeDrawPoints(
      sourcePoints,
      tolerance
    );

  if (
    simplified.length < 2
  ) {
    return null;
  }

  const path =
    createBaseElement(
      "path"
    );

  path.dataset.name =
    `Free Draw ${objectCounter}`;

  path.dataset.shapeType =
    "freeDraw";

  path.dataset.closed =
    "false";

  path.dataset.freeDrawSmoothing =
    String(smoothing);

  path.setAttribute(
    "fill",
    "none"
  );

  path._anchors =
    freeDrawAnchorsFromPoints(
      simplified,
      smoothing
    );

  path.dataset.pathCornerRadii =
    JSON.stringify(
      Array(
        path._anchors.length
      ).fill(0)
    );

  updatePathD(
    path
  );

  art.appendChild(
    path
  );

  setSelection(
    [path],
    path
  );

  renderLayers();

  recordHistory({
    label:
      "Free Draw Path Created",
    detail:
      `${path._anchors.length} anchors • ${Math.round(smoothing)}% smoothing`
  });

  toolStatus.textContent =
    `Free Draw: ${path._anchors.length} anchors • ${Math.round(smoothing)}% smoothing`;

  return path;
}



/* ---------------- 2-POINT PERSPECTIVE ---------------- */

function normalizePerspective2State(
  data = perspective2State
) {
  const horizonY =
    Number.isFinite(
      Number(data?.horizonY)
    )
      ? Number(data.horizonY)
      : canvasHeight * 0.34;

  const leftX =
    Number.isFinite(
      Number(data?.leftVP?.x)
    )
      ? Number(data.leftVP.x)
      : -canvasWidth * 0.28;

  const rightX =
    Number.isFinite(
      Number(data?.rightVP?.x)
    )
      ? Number(data.rightVP.x)
      : canvasWidth * 1.28;

  return {
    horizonY,
    leftVP: {
      x: leftX,
      y: horizonY
    },
    rightVP: {
      x: rightX,
      y: horizonY
    },
    visible:
      data?.visible === true,
    activeSide:
      ["left", "right", "horizontal"].includes(
        data?.activeSide
      )
        ? data.activeSide
        : "right"
  };
}


function togglePerspective2Mode(
  force = null
) {
  const next =
    force === null
      ? !perspective2State.visible
      : Boolean(force);

  perspective2State.visible =
    next;

  if (next) {
    perspective2State =
      normalizePerspective2State(
        perspective2State
      );

    toolStatus.textContent =
      "Perspective grid on — choose Left, Right, or Top / Bottom plane";

    refreshPerspective2LinkedShapes();
  }

  drawPerspective2Grid();
  scheduleAutosave();
}

perspective2Toggle?.addEventListener(
  "click",
  event => {
    event.preventDefault();
    event.stopPropagation();
    togglePerspective2Mode();
  }
);

perspectivePlaneSelector?.addEventListener(
  "click",
  event => {
    const button =
      event.target.closest(
        "[data-perspective-plane]"
      );

    if (!button) return;

    perspective2State.activeSide =
      button.dataset.perspectivePlane;

    drawPerspective2Grid();

    toolStatus.textContent =
      perspective2State.activeSide ===
        "horizontal"
        ? "Perspective plane: Top / Bottom"
        : `Perspective plane: ${capitalize(
            perspective2State.activeSide
          )}`;

    scheduleAutosave();
  }
);

function resetPerspective2Grid() {
  perspective2State =
    normalizePerspective2State({
      horizonY:
        canvasHeight * 0.34,
      leftVP: {
        x:
          -canvasWidth * 0.28
      },
      rightVP: {
        x:
          canvasWidth * 1.28
      },
      visible: true
    });

  drawPerspective2Grid();
  scheduleAutosave();
}

function lineYAtX(
  a,
  b,
  x
) {
  const dx =
    b.x - a.x;

  if (
    Math.abs(dx) <
      1e-9
  ) {
    return a.y;
  }

  const t =
    (x - a.x) /
    dx;

  return (
    a.y +
    (b.y - a.y) *
      t
  );
}

function perspective2PlanePoints(
  start,
  end
) {
  const dx =
    end.x - start.x;

  const vp =
    dx >= 0
      ? perspective2State.rightVP
      : perspective2State.leftVP;

  const nearX =
    start.x;

  const farX =
    end.x;

  const topNearY =
    Math.min(
      start.y,
      end.y
    );

  const bottomNearY =
    Math.max(
      start.y,
      end.y
    );

  const topFarY =
    lineYAtX(
      {
        x: nearX,
        y: topNearY
      },
      vp,
      farX
    );

  const bottomFarY =
    lineYAtX(
      {
        x: nearX,
        y: bottomNearY
      },
      vp,
      farX
    );

  return [
    {
      x: nearX,
      y: topNearY
    },
    {
      x: farX,
      y: topFarY
    },
    {
      x: farX,
      y: bottomFarY
    },
    {
      x: nearX,
      y: bottomNearY
    }
  ];
}

function perspective2PathD(
  points
) {
  if (
    !Array.isArray(points) ||
    points.length !== 4
  ) {
    return "";
  }

  return [
    `M ${points[0].x} ${points[0].y}`,
    `L ${points[1].x} ${points[1].y}`,
    `L ${points[2].x} ${points[2].y}`,
    `L ${points[3].x} ${points[3].y}`,
    "Z"
  ].join(" ");
}

function drawPerspective2Grid() {
  perspectiveOverlay.replaceChildren();

  const show =
    perspective2State.visible === true;

  perspectiveOverlay.style.display =
    show
      ? ""
      : "none";

  perspective2Toggle?.classList.toggle(
    "active",
    show
  );

  perspective2Toggle?.setAttribute(
    "aria-pressed",
    show
      ? "true"
      : "false"
  );

  if (perspectivePlaneSelector) {
    perspectivePlaneSelector.hidden =
      !show;

    perspectivePlaneSelector
      .querySelectorAll(
        "[data-perspective-plane]"
      )
      .forEach(
        button => {
          button.classList.toggle(
            "active",
            button.dataset.perspectivePlane ===
              perspective2State.activeSide
          );
        }
      );
  }

  if (!show) return;

  const state =
    normalizePerspective2State(
      perspective2State
    );

  perspective2State = state;

  const horizon =
    svgEl(
      "line",
      {
        x1:
          -canvasWidth * 2,
        y1:
          state.horizonY,
        x2:
          canvasWidth * 3,
        y2:
          state.horizonY,
        class:
          "perspective-horizon",
        "pointer-events":
          "none"
      }
    );

  perspectiveOverlay.appendChild(
    horizon
  );

  const bottom =
    canvasHeight * 1.25;

  const guideXs = [];
  const steps = 9;

  for (
    let index = 0;
    index <= steps;
    index += 1
  ) {
    guideXs.push(
      canvasWidth *
        (index / steps)
    );
  }

  [
    state.leftVP,
    state.rightVP
  ].forEach(
    (vp, vpIndex) => {
      guideXs.forEach(
        x => {
          perspectiveOverlay.appendChild(
            svgEl(
              "line",
              {
                x1: vp.x,
                y1: vp.y,
                x2: x,
                y2: bottom,
                class:
                  vpIndex === 0
                    ? "perspective-guide perspective-guide-left"
                    : "perspective-guide perspective-guide-right",
                "pointer-events":
                  "none"
              }
            )
          );
        }
      );
    }
  );

  [
    {
      key: "left",
      point:
        state.leftVP
    },
    {
      key: "right",
      point:
        state.rightVP
    }
  ].forEach(
    item => {
      perspectiveOverlay.appendChild(
        svgEl(
          "circle",
          {
            cx:
              item.point.x,
            cy:
              item.point.y,
            r:
              7 / Math.max(
                zoom,
                0.3
              ),
            class:
              [
                "perspective-vp",
                `perspective-vp-${item.key}`,
                perspective2State.activeSide ===
                  item.key
                  ? "perspective-vp-active"
                  : ""
              ]
                .filter(Boolean)
                .join(" "),
            "data-perspective-handle":
              `${item.key}-vp`
          }
        )
      );

      perspectiveOverlay.appendChild(
        svgEl(
          "circle",
          {
            cx:
              item.point.x,
            cy:
              item.point.y,
            r:
              2 / Math.max(
                zoom,
                0.3
              ),
            class:
              "perspective-vp-dot",
            "pointer-events":
              "none"
          }
        )
      );
    }
  );

  perspectiveOverlay.appendChild(
    svgEl(
      "rect",
      {
        x:
          canvasWidth / 2 -
          18 / Math.max(
            zoom,
            0.3
          ),
        y:
          state.horizonY -
          4 / Math.max(
            zoom,
            0.3
          ),
        width:
          36 / Math.max(
            zoom,
            0.3
          ),
        height:
          8 / Math.max(
            zoom,
            0.3
          ),
        rx:
          3 / Math.max(
            zoom,
            0.3
          ),
        class:
          "perspective-horizon-handle",
        "data-perspective-handle":
          "horizon"
      }
    )
  );

  if (
    perspective2Draw?.preview
  ) {
    perspectiveOverlay.appendChild(
      perspective2Draw.preview
    );
  }
}

function beginPerspective2HandleDrag(
  handle,
  point,
  pointerId
) {
  if (handle === "left-vp") {
    perspective2State.activeSide =
      "left";
  } else if (
    handle === "right-vp"
  ) {
    perspective2State.activeSide =
      "right";
  }

  perspective2Drag = {
    handle,
    pointerId,
    start: {
      ...point
    },
    original:
      normalizePerspective2State(
        perspective2State
      )
  };

  return true;
}

function updatePerspective2HandleDrag(
  point
) {
  if (!perspective2Drag) {
    return false;
  }

  const handle =
    perspective2Drag.handle;

  if (
    handle === "horizon"
  ) {
    const y =
      point.y;

    perspective2State.horizonY =
      y;

    perspective2State.leftVP.y =
      y;

    perspective2State.rightVP.y =
      y;
  } else if (
    handle === "left-vp"
  ) {
    perspective2State.leftVP.x =
      point.x;
  } else if (
    handle === "right-vp"
  ) {
    perspective2State.rightVP.x =
      point.x;
  }

  refreshPerspective2LinkedShapes();
  drawPerspective2Grid();
  drawSelection();

  return true;
}

function endPerspective2HandleDrag() {
  if (!perspective2Drag) {
    return false;
  }

  perspective2Drag =
    null;

  scheduleAutosave();

  return true;
}

function beginPerspective2Draw(
  point,
  pointerId
) {
  deselect();

  const preview =
    svgEl(
      "path",
      {
        d: "",
        class:
          "perspective-draw-preview",
        "pointer-events":
          "none"
      }
    );

  perspective2Draw = {
    pointerId,
    start: {
      ...point
    },
    current: {
      ...point
    },
    preview
  };

  drawPerspective2Grid();

  return true;
}

function updatePerspective2Draw(
  point
) {
  if (!perspective2Draw) {
    return false;
  }

  perspective2Draw.current = {
    ...point
  };

  const points =
    perspective2PlanePoints(
      perspective2Draw.start,
      point
    );

  perspective2Draw.preview.setAttribute(
    "d",
    perspective2PathD(
      points
    )
  );

  drawPerspective2Grid();

  return true;
}

function finishPerspective2Draw() {
  if (!perspective2Draw) {
    return false;
  }

  const start =
    perspective2Draw.start;

  const end =
    perspective2Draw.current;

  const width =
    Math.abs(
      end.x - start.x
    );

  const height =
    Math.abs(
      end.y - start.y
    );

  perspective2Draw =
    null;

  drawPerspective2Grid();

  if (
    width < 4 ||
    height < 4
  ) {
    return false;
  }

  const points =
    perspective2PlanePoints(
      start,
      end
    );

  const path =
    createBaseElement(
      "path"
    );

  path.dataset.name =
    `Perspective Plane ${objectCounter}`;

  path.dataset.closed =
    "true";

  path.dataset.shape =
    "true";

  path.dataset.perspective2 =
    "true";

  path.dataset.perspectiveSide =
    end.x >= start.x
      ? "right"
      : "left";

  path._anchors =
    points.map(
      point => ({
        x: point.x,
        y: point.y,
        inX: point.x,
        inY: point.y,
        outX: point.x,
        outY: point.y,
        handleMode:
          "corner"
      })
    );

  path.dataset.pathCornerRadii =
    JSON.stringify(
      Array(
        points.length
      ).fill(0)
    );

  path.setAttribute(
    "fill",
    fill.value
  );

  updatePathD(
    path
  );

  art.appendChild(
    path
  );

  setSelection(
    [path],
    path
  );

  renderLayers();

  recordHistory({
    label:
      "Perspective Plane Created",
    detail:
      `${path.dataset.perspectiveSide} vanishing point`
  });

  toolStatus.textContent =
    "2-Point Perspective: plane created";

  return true;
}

/* ---------------- POINTER EVENTS ---------------- */

svg.addEventListener("pointerdown", event => {
  let position = pointerPosition(event);

  if (
    event.button === 0 &&
    constraintMakerAnglePlacement &&
    !constraintMakerPendingPlacement
  ) {
    beginAngleConstraintValueEntry();

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    event.button === 0 &&
    constraintMakerAutoFirstEdge &&
    constraintMakerAngleHoverEdge &&
    !constraintMakerPendingPlacement
  ) {
    const second =
      constraintMakerAngleHoverEdge;

    constraintMakerSelectedEdges = [
      constraintMakerAutoFirstEdge,
      edgeConstraintRefFromHit(
        second
      )
    ];

    constraintMakerAngleHoverEdge =
      null;

    /*
     * We are now definitely making an angle, not a distance. Remove the
     * distance endpoint/placement state so the generic distance pointer
     * handler cannot rebuild a dotted distance dimension.
     */
    constraintMakerPlacement =
      null;

    constraintMakerPlacementMode =
      null;

    crossConstraintEndpointA =
      null;

    crossConstraintEndpointB =
      null;

    constraintMakerActive =
      false;

    constraintMakerAnglePlacement = {
      radius:
        34 /
        Math.max(
          zoom,
          0.3
        )
    };

    toolStatus.textContent =
      "Move the cursor to position the angle dimension";

    drawSelection();

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    event.button === 0 &&
    constraintMakerPlacement &&
    crossConstraintEndpointA &&
    crossConstraintEndpointB &&
    !constraintMakerPendingPlacement
  ) {
    beginConstraintValueEntry();

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    event.button === 0 &&
    constraintMakerActive
  ) {
    const hit =
      constraintMakerHitGeometry(
        event.clientX,
        event.clientY
      );

    if (
      hit?.type ===
        "edge"
    ) {
      setConstraintMakerAutoFirstEdge(
        hit
      );

      constraintMakerActive =
        false;
    } else if (
      hit?.type ===
        "vertex"
    ) {
      setConstraintMakerSelectionFromVertex(
        hit
      );
    }

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    event.button === 0 &&
    constraintMakerType === "__legacy-angle__" &&
    constraintMakerAnglePlacement &&
    !constraintMakerPendingPlacement
  ) {
    beginAngleConstraintValueEntry();

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    event.button === 0 &&
    constraintMakerType === "__legacy-angle__" &&
    constraintMakerActive
  ) {
    const hit =
      constraintMakerAngleHoverEdge ||
      constraintMakerHitEdge(
        event.clientX,
        event.clientY
      );

    if (
      hit &&
      angleHoverEdgeIsValid(hit)
    ) {
      selectConstraintMakerAngleEdge(hit);
    }

    event.preventDefault();
    event.stopPropagation();
    return;
  }


  if (event.button === 0) {
    if (
      constraintMakerPlacement &&
      crossConstraintEndpointA &&
      crossConstraintEndpointB
    ) {
      beginConstraintValueEntry();
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (constraintMakerActive) {
      /*
       * Prefer the editor's actual anchor handles. This keeps the maker in
       * lockstep with normal Vertex Selection and selectedAnchorIndices.
       */
      const anchorHandle =
        event.target.closest(
          "[data-anchor-index]"
        );

      if (
        anchorHandle &&
        selected &&
        selectedItems.length === 1 &&
        selected.tagName === "path"
      ) {
        const index =
          Number(
            anchorHandle.dataset
              .anchorIndex
          );

        const alreadyHasOne =
          selectedAnchorIndices.size > 0;

        setVertexAnchorSelection(
          index,
          alreadyHasOne
        );

        drawSelection();

        if (
          selectedConstraintVertexIndices()
            .length === 2
        ) {
          constraintMakerSelectionFromCurrentVertexSelection();
        } else {
          toolStatus.textContent =
            "Distance: select the second vertex";
        }

        event.preventDefault();
        event.stopPropagation();
        return;
      }

      /*
       * Edge picking still uses the CAD hit-test because an edge is not part
       * of the editor's anchor-selection state.
       */
      const hit =
        constraintMakerHitGeometry(
          event.clientX,
          event.clientY
        );

      if (hit?.type === "edge") {
        setConstraintMakerSelectionFromEdge(
          hit
        );
      } else if (
        hit?.type === "vertex"
      ) {
        /*
         * Fallback for a vertex hit when the overlay handle itself was not
         * the event target (e.g. transform/zoom edge cases). Select the path
         * normally, then use the same authoritative anchor selection.
         */
        if (
          selected !== hit.path
        ) {
          selectElement(
            hit.path,
            false
          );
        }

        const alreadyHasOne =
          selectedAnchorIndices.size > 0;

        setVertexAnchorSelection(
          hit.index,
          alreadyHasOne
        );

        drawSelection();

        if (
          selectedConstraintVertexIndices()
            .length === 2
        ) {
          constraintMakerSelectionFromCurrentVertexSelection();
        }
      }

      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }

  const selectionPanModifier =
    navigator.platform.toLowerCase().includes("mac")
      ? event.metaKey
      : event.ctrlKey;

  if (
    selectionPanModifier &&
    event.button === 0
  ) {
    closeCanvasContextMenu();

    selectionPanDrag = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startPanX: zoomPanX,
      startPanY: zoomPanY
    };

    svg.setPointerCapture(event.pointerId);
    clearSnapGuides();
    selectionQuickMenu.hidden = true;
    svg.style.cursor = "grabbing";

    event.preventDefault();
    return;
  }

  const activeRadialRepeat =
    selectedRadialRepeat();

  const activeRadialSettings =
    activeRadialRepeat
      ? normalizeRadialRepeatSettings(
          radialRepeatSettings(
            activeRadialRepeat
          ) || {}
        )
      : null;

  const activeRadialCenterCanvas =
    activeRadialRepeat &&
    activeRadialSettings
      ? canvasPointFromLocal(
          activeRadialRepeat,
          activeRadialSettings.centerX,
          activeRadialSettings.centerY
        )
      : null;

  const radialCenterHitDistance =
    activeRadialCenterCanvas
      ? Math.hypot(
          position.x -
            activeRadialCenterCanvas.x,
          position.y -
            activeRadialCenterCanvas.y
        )
      : Infinity;



  const activeThreeDRepeat =
    selectedThreeDExtrude();

  const threeDOrbitSurface =
    (
      event.button === 0 &&
      threeDPanelRequested &&
      activeThreeDRepeat
    )
      ? threeDNearestFaceAtClientPoint(
          event.clientX,
          event.clientY,
          activeThreeDRepeat
        )
      : null;

  if (
    event.button === 0 &&
    threeDPanelRequested &&
    activeThreeDRepeat &&
    threeDOrbitSurface
  ) {
    const repeat =
      activeThreeDRepeat;

    const settings =
      normalizeThreeDSettings(
        threeDSettings(repeat) || {}
      );

    threeDOrbitDrag = {
      pointerId:
        event.pointerId,
      repeat,
      startClientX:
        event.clientX,
      startClientY:
        event.clientY,
      startRotateX:
        settings.rotateX,
      startRotateY:
        settings.rotateY,
      faceType:
        threeDOrbitSurface.dataset
          .threeDFace ||
        "side",
      moved:
        false
    };

    svg.setPointerCapture(
      event.pointerId
    );

    svg.style.cursor =
      "grabbing";

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  const pathRepeatAnchorHandle =
    event.target.closest(
      "[data-path-repeat-anchor-index]"
    );

  const pathRepeatControlHandle =
    event.target.closest(
      "[data-path-repeat-control-index]"
    );

  const pathRepeatLinePointHandle =
    event.target.closest(
      "[data-path-repeat-line-point]"
    );

  if (
    event.button === 0 &&
    pathRepeatGuideEdit &&
    pathRepeatPanelRequested &&
    selectedPathRepeat() &&
    (
      pathRepeatAnchorHandle ||
      pathRepeatControlHandle ||
      pathRepeatLinePointHandle
    )
  ) {
    const repeat =
      selectedPathRepeat();

    const guide =
      pathRepeatGuideForEditing(
        repeat
      );

    if (guide) {
      if (
        pathRepeatAnchorHandle
      ) {
        pathRepeatGuideDrag = {
          type:
            "anchor",
          pointerId:
            event.pointerId,
          repeat,
          guide,
          index:
            Number(
              pathRepeatAnchorHandle.dataset
                .pathRepeatAnchorIndex
            )
        };
      } else if (
        pathRepeatControlHandle
      ) {
        pathRepeatGuideDrag = {
          type:
            "control",
          pointerId:
            event.pointerId,
          repeat,
          guide,
          index:
            Number(
              pathRepeatControlHandle.dataset
                .pathRepeatControlIndex
            ),
          side:
            pathRepeatControlHandle.dataset
              .pathRepeatControlSide
        };
      } else {
        pathRepeatGuideDrag = {
          type:
            "line",
          pointerId:
            event.pointerId,
          repeat,
          guide,
          linePoint:
            pathRepeatLinePointHandle.dataset
              .pathRepeatLinePoint
        };
      }

      svg.setPointerCapture(
        event.pointerId
      );

      event.preventDefault();
      event.stopPropagation();
      return;
    }
  }

  const radialCenterHandle =
    event.target.closest(
      "[data-radial-repeat-center]"
    );

  if (
    event.button === 0 &&
    activeRadialRepeat &&
    isRadialRepeatEditingActive(
      activeRadialRepeat
    ) &&
    (
      radialCenterHandle ||
      radialCenterHitDistance <=
        14 /
        Math.max(
          zoom,
          0.3
        )
    )
  ) {
    radialRepeatCenterDrag = {
      pointerId:
        event.pointerId,
      repeat:
        activeRadialRepeat,
      /*
       * Radial geometry is stored in the repeat group's local coordinate
       * system so moving the group does not invalidate the center/anchor.
       */
      anchorCenter: {
        x:
          activeRadialSettings.anchorCenterX,
        y:
          activeRadialSettings.anchorCenterY
      }
    };

    svg.setPointerCapture(
      event.pointerId
    );

    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (
    radialRepeatCenterPick &&
    event.button === 0
  ) {
    const snappedCenter =
      snapRadialRepeatCenterPoint(
        position,
        radialRepeatCenterPick.sourceCenter,
        []
      );

    commitRadialRepeatCenter(
      snappedCenter
    );

    event.preventDefault();
    return;
  }

  const perspectiveHandle =
    event.target.closest(
      "[data-perspective-handle]"
    );

  if (
    perspective2State.visible &&
    perspectiveHandle &&
    event.button === 0
  ) {
    beginPerspective2HandleDrag(
      perspectiveHandle.dataset
        .perspectiveHandle,
      position,
      event.pointerId
    );

    svg.setPointerCapture(
      event.pointerId
    );

    event.preventDefault();
    return;
  }

  if (
    activeTool === "freeDraw" &&
    event.button === 0
  ) {
    beginFreeDrawStroke(
      position,
      event.pointerId
    );

    svg.setPointerCapture(
      event.pointerId
    );

    event.preventDefault();
    return;
  }

  if (activeTool === "text" && event.button === 0) {
    deselect();

    textCreateDrag = {
      pointerId: event.pointerId,
      start: position,
      current: position,
      guide: document.createElementNS(SVG_NS, "rect")
    };

    textCreateDrag.guide.classList.add("text-area-guide");
    textCreateDrag.guide.setAttribute("x", position.x);
    textCreateDrag.guide.setAttribute("y", position.y);
    textCreateDrag.guide.setAttribute("width", 0);
    textCreateDrag.guide.setAttribute("height", 0);
    selectionOverlay.appendChild(textCreateDrag.guide);

    svg.setPointerCapture(event.pointerId);
    event.preventDefault();
    return;
  }

  /* Two-click shape creation must take priority over selection handles.
     First click starts, mouse move previews, second click commits. */
  if (["rect", "ellipse", "polygon", "star", "line"].includes(activeTool)) {
    const polygonRadiusMode =
      activeTool === "polygon" &&
      Boolean(pendingShape);

    position = pendingShape
      ? (
          polygonRadiusMode
            ? snapPoint(
                position,
                [pendingShape]
              )
            : snapShapeCreationPoint(
                position,
                event.shiftKey,
                event.altKey
              )
        )
      : snapPoint(position, []);

    drawSnapGuides();

    if (
      activeTool === "polygon" &&
      !pendingShape
    ) {
      startPoint = position;
      openPolygonSidesModal(
        position
      );

      event.preventDefault();
      return;
    }

    if (!pendingShape) {
      deselect();
      startPoint = position;
      pendingShape = createShape(position);
      selected = pendingShape;
      selectedItems = [pendingShape];
      updatePropertyControls();
      updatePendingShape(
        position,
        event.shiftKey,
        event.altKey
      );
      renderLayers();
    } else {
      updatePendingShape(
        position,
        activeTool === "polygon"
          ? true
          : event.shiftKey,
        activeTool === "polygon"
          ? true
          : event.altKey
      );
      let finished = pendingShape;

      if (
        perspective2State.visible &&
        startPoint &&
        ["rect", "polygon"].includes(
          finished.tagName
        )
      ) {
        finished =
          convertPendingShapeToPerspectivePath(
            finished,
            startPoint,
            position
          );
      }

      pendingShape = null;
      startPoint = null;
      setSelection([finished], finished);

      if (
        !perspective2State.visible
      ) {
        setTool("select");
      } else {
        drawPerspective2Grid();
      }

      recordHistory({
        label: `${historyObjectLabel(finished)} Created`,
        detail: "Shape added"
      });
    }

    event.preventDefault();
    return;
  }

  if (activeTool === "shapeBuilder") {
    const eligible = selectedItems.filter(isShapeBuilderEligible);

    if (eligible.length < 2) {
      toolStatus.textContent = "Shape Builder: select at least 2 closed shapes";
      return;
    }

    if (!buildShapeBuilderRegions(eligible)) {
      toolStatus.textContent =
        "Shape Builder: could not split the selected shapes into regions";
      return;
    }

    shapeBuilderDrawing = true;
    if (
    textCreateDrag &&
    event.pointerId === textCreateDrag.pointerId
  ) {
    textCreateDrag.current = position;

    const x = Math.min(textCreateDrag.start.x, position.x);
    const y = Math.min(textCreateDrag.start.y, position.y);
    const width = Math.abs(position.x - textCreateDrag.start.x);
    const height = Math.abs(position.y - textCreateDrag.start.y);

    textCreateDrag.guide.setAttribute("x", x);
    textCreateDrag.guide.setAttribute("y", y);
    textCreateDrag.guide.setAttribute("width", width);
    textCreateDrag.guide.setAttribute("height", height);

    event.preventDefault();
    return;
  }

  shapeBuilderAltHeld = event.altKey;
    shapeBuilderSubtracting = event.altKey;
    shapeBuilderHoverRegion = null;
    clearShapeBuilderHover();
    shapeBuilderPoints = [position];
    shapeBuilderHits = [];

    updateShapeBuilderHits();

    toolStatus.textContent = shapeBuilderSubtracting
      ? "Shape Builder: subtract regions — release to remove"
      : "Shape Builder: merge regions — drag through regions to combine";

    drawSelection();
    drawShapeBuilderStroke();

    svg.setPointerCapture(event.pointerId);
    event.preventDefault();
    return;
  }

  const primitiveVertexHandle =
    event.target.closest(
      "[data-primitive-vertex-index]"
    );

  if (
    primitiveVertexHandle &&
    selected &&
    activeTool === "vertex"
  ) {
    const primitiveIndex =
      Number(
        primitiveVertexHandle.dataset
          .primitiveVertexIndex
      );

    if (event.shiftKey) {
      setVertexAnchorSelection(
        primitiveIndex,
        true
      );
      drawSelection();
      event.preventDefault();
      return;
    }

    if (
      beginPrimitiveVertexDrag(
        primitiveVertexHandle,
        position
      )
    ) {
      drawSelection();
      svg.setPointerCapture(
        event.pointerId
      );
      event.preventDefault();
      return;
    }
  }

  const polygonCornerSelect = event.target.closest("[data-polygon-corner-select]");

  if (polygonCornerSelect && selected && activeTool === "vertex") {
    togglePolygonCorner(Number(polygonCornerSelect.dataset.polygonCornerSelect));
    event.preventDefault();
    return;
  }

  const cornerSelect = event.target.closest("[data-corner-select]");

  if (cornerSelect && selected && activeTool === "vertex") {
    toggleRoundedCorner(cornerSelect.dataset.cornerSelect);
    event.preventDefault();
    return;
  }

  const imageCropHandle =
    event.target.closest(
      "[data-image-crop-handle]"
    );

  if (
    imageCropHandle &&
    imageCropTarget ===
      selected &&
    activeTool ===
      "select"
  ) {
    if (
      beginImageCropHandleDrag(
        imageCropHandle.dataset
          .imageCropHandle,
        position,
        event.pointerId
      )
    ) {
      svg.setPointerCapture(
        event.pointerId
      );

      event.preventDefault();
      return;
    }
  }

  const handle = event.target.closest("[data-handle], [data-anchor-index], [data-control-index]");

  if (
    handle &&
    selected &&
    activeTool === "select" &&
    handle.dataset.handle ===
      "center-move"
  ) {
    if (
      beginCenterMoveDrag(
        position
      )
    ) {
      svg.setPointerCapture(
        event.pointerId
      );

      event.preventDefault();
      return;
    }
  }

  if (handle && selected) {
    if (
      activeTool === "vertex" &&
      handle.dataset.anchorIndex !== undefined &&
      event.shiftKey
    ) {
      setVertexAnchorSelection(
        Number(
          handle.dataset.anchorIndex
        ),
        true
      );
      drawSelection();
      event.preventDefault();
      return;
    }

    const isVertexHandle =
      handle.dataset.anchorIndex !== undefined ||
      handle.dataset.controlIndex !== undefined ||
      handle.dataset.handle === "line-start" ||
      handle.dataset.handle === "line-end" ||
      handle.dataset.handle === "corner-radius" ||
      handle.dataset.handle === "polygon-corner-radius" ||
      handle.dataset.handle === "path-corner-radius";

    const isObjectHandle =
      handle.dataset.handle === "rotate" ||
      [
        "nw", "n", "ne", "e",
        "se", "s", "sw", "w"
      ].includes(handle.dataset.handle);

    if (
      activeTool === "vertex" &&
      handle.dataset.multipathVertex ===
        "true" &&
      handle.dataset.anchorIndex !==
        undefined
    ) {
      const ownerPath =
        handle.__vertexOwnerPath;

      if (
        ownerPath &&
        selectedItems.includes(
          ownerPath
        )
      ) {
        const index =
          Number(
            handle.dataset
              .anchorIndex
          );

        const alreadySelected =
          selectedVertexRefIsSelected(
            ownerPath,
            index
          );

        /*
         * Selection semantics:
         * - first plain click selects one vertex
         * - Shift-click adds/removes a vertex across the selected path set
         * - pressing an already-selected vertex NEVER mutates the registry;
         *   it starts a drag of the existing selected vertex set
         */
        if (
          !alreadySelected
        ) {
          if (
            event.shiftKey
          ) {
            toggleSelectedVertexRef(
              ownerPath,
              index,
              true
            );
          } else if (
            selectedVertexRefsPruned()
              .length === 0
          ) {
            toggleSelectedVertexRef(
              ownerPath,
              index,
              false
            );
          } else {
            /*
             * In multi-path Vertex mode, a second plain vertex click is
             * treated additively so the CAD workflow can select A then B
             * without requiring Shift. Clicking empty canvas/marquee still
             * starts a fresh selection.
             */
            toggleSelectedVertexRef(
              ownerPath,
              index,
              true
            );
          }
        }

        syncOwnerPathAnchorMirror(
          ownerPath,
          index
        );

        notifyConstraintMakerFromVertexRefs();

        if (
          selectedVertexRefIsSelected(
            ownerPath,
            index
          ) &&
          beginMultiPathVertexDrag(
            ownerPath,
            index,
            position
          )
        ) {
          svg.setPointerCapture(
            event.pointerId
          );
        }

        drawSelection();
        renderLayers();

        event.preventDefault();
        return;
      }
    }

    if (
      (activeTool === "vertex" && isVertexHandle) ||
      (activeTool === "select" && isObjectHandle)
    ) {
      beginGeometryHandleDrag(handle, position);
      drawSelection();
      svg.setPointerCapture(event.pointerId);
      event.preventDefault();
      return;
    }
  }

  if (activeTool === "vertex") {
    let target =
      event.target.closest(
        "[data-object='true']"
      );

    if (
      target &&
      !isLayerInteractive(target)
    ) {
      target = null;
    }

    if (
      target &&
      !selectedItems.includes(
        target
      )
    ) {
      /*
       * Vertex Selection only edits the paths already chosen with Selection.
       * Clicking an unselected path does not change the working set.
       */
      toolStatus.textContent =
        "Use Selection to add this path first";

      event.preventDefault();
      return;
    }

    /*
     * Once an object is active in Vertex Selection, dragging from the object
     * itself or empty canvas creates an anchor marquee instead of moving the
     * whole object. Shift preserves the existing anchor selection.
     */
    if (
      selectedItems.some(
        item =>
          item?.tagName ===
            "path"
      ) &&
      beginVertexMarquee(
        position,
        event.shiftKey
      )
    ) {
      svg.setPointerCapture(
        event.pointerId
      );

      drawSelection();
      drawMarquee(
        currentVertexMarqueeBounds(
          position
        )
      );

      event.preventDefault();
      return;
    }

    if (!event.shiftKey) {
      selected = null;
      selectedItems = [];
      selectedAnchorIndices.clear();
      selectedAnchorIndex = null;
      drawSelection();
      renderLayers();
    }

    return;
  }

  if (activeTool === "select" && event.detail >= 2) {
    const textTarget = event.target.closest("text[data-object='true']");
    if (textTarget && isLayerInteractive(textTarget)) {
      beginTextEditing(textTarget);
      event.preventDefault();
      return;
    }
  }

  if (activeTool === "select") {
    let target = event.target.closest("[data-object='true']");

    if (target && !isLayerInteractive(target)) {
      target = null;
    }

    if (!target) {
      if (!event.shiftKey) {
        selected = null;
        selectedItems = [];
        drawSelection();
        renderLayers();
      }

      marqueeStart = position;
      marquee = {
        additive: event.shiftKey,
        baseSelection: event.shiftKey ? [...selectedItems] : []
      };

      drawMarquee({
        left: position.x,
        top: position.y,
        right: position.x,
        bottom: position.y
      });

      svg.setPointerCapture(event.pointerId);
      return;
    }

    if (event.shiftKey) {
      selectElement(target, true);
      return;
    }

    if (!selectedItems.includes(target)) {
      selectElement(target);
    } else {
      selected = target;
      drawSelection();
      renderLayers();
    }

    dragging = true;
    dragOffset = {
      x: position.x,
      y: position.y,
      originals: selectedItems.map(el => {
        const t = getTranslation(el);
        return { element: el, tx: t.x, ty: t.y };
      })
    };

    svg.setPointerCapture(event.pointerId);
    return;
  }

  if (activeTool === "pen") {
    if (
      !activePath &&
      beginContinuingSelectedOpenPath(position)
    ) {
      svg.setPointerCapture(event.pointerId);
      event.preventDefault();
      return;
    }

    if (!activePath) {
      const insertionCandidate =
        penIntermediateAnchorCandidate(
          position
        );

      if (
        insertionCandidate &&
        insertPenAnchorOnExistingPath(
          insertionCandidate
        )
      ) {
        event.preventDefault();
        return;
      }
    }

    position = snapPoint(
      position,
      activePath ? [activePath] : []
    );

    drawSnapGuides();

    penPointerDown = true;
    penDownPoint = position;

    if (!activePath) {
      startPath(position);
      penPendingAnchor = pathAnchors[0];
    } else if (
      event.target.closest("[data-pen-close='true']") ||
      closePathIfNearFirst(position)
    ) {
      closeActivePath();
      event.preventDefault();
      return;
    } else {
      penPendingAnchor = addPathAnchor(position);
    }

    drawSelection();
    svg.setPointerCapture(event.pointerId);
    return;
  }

});

svg.addEventListener("pointermove", event => {
  if (
    constraintMakerAnglePlacement &&
    constraintMakerSelectedEdges.length === 2 &&
    !constraintMakerPendingPlacement
  ) {
    constraintMakerPlacement =
      null;

    constraintMakerPlacementMode =
      null;

    updateConstraintMakerAnglePlacement(
      event.clientX,
      event.clientY
    );

    drawSelection();
    svg.style.cursor =
      "crosshair";

    return;
  }


  if (
    constraintMakerAutoFirstEdge &&
    !constraintMakerPendingPlacement &&
    !constraintMakerAnglePlacement
  ) {
    const adjacent =
      autoConstraintAdjacentEdgeHit(
        event.clientX,
        event.clientY
      );

    constraintMakerAngleHoverEdge =
      adjacent;

    if (adjacent) {
      constraintMakerPlacement =
        null;

      constraintMakerPlacementMode =
        null;

      drawSelection();
      svg.style.cursor =
        "crosshair";

      return;
    }

    updateConstraintMakerPlacementFromPointer(
      event.clientX,
      event.clientY
    );

    drawSelection();
    svg.style.cursor =
      "crosshair";

    return;
  }


  if (
    constraintMakerType === "__legacy-angle__" &&
    constraintMakerAnglePlacement &&
    !constraintMakerPendingPlacement
  ) {
    updateConstraintMakerAnglePlacement(
      event.clientX,
      event.clientY
    );

    drawSelection();
    svg.style.cursor = "crosshair";
    return;
  }

  if (
    !constraintMakerAnglePlacement &&
    crossConstraintEndpointA &&
    crossConstraintEndpointB &&
    !constraintMakerActive &&
    !constraintMakerPendingPlacement
  ) {
    updateConstraintMakerPlacementFromPointer(
      event.clientX,
      event.clientY
    );

    drawSelection();
    svg.style.cursor = "crosshair";
    return;
  }

  if (constraintMakerActive) {
    constraintMakerHover =
      constraintMakerHitGeometry(
        event.clientX,
        event.clientY
      );

    drawSelection();

    svg.style.cursor =
      constraintMakerHover
        ? "crosshair"
        : "not-allowed";

    return;
  }

  if (
    threeDOrbitDrag &&
    threeDOrbitDrag.pointerId ===
      event.pointerId
  ) {
    const repeat =
      threeDOrbitDrag.repeat;

    if (
      !repeat?.isConnected
    ) {
      threeDOrbitDrag =
        null;
      return;
    }

    const settings =
      normalizeThreeDSettings(
        threeDSettings(repeat) || {}
      );

    const dx =
      event.clientX -
      threeDOrbitDrag.startClientX;

    const dy =
      event.clientY -
      threeDOrbitDrag.startClientY;

    if (
      Math.hypot(
        dx,
        dy
      ) > 3
    ) {
      threeDOrbitDrag.moved =
        true;
    }

    /*
     * Trackball-style basic orbit:
     * horizontal drag -> Y rotation
     * vertical drag   -> X rotation
     */
    settings.rotateY =
      Math.max(
        -180,
        Math.min(
          180,
          threeDOrbitDrag.startRotateY -
          dx * 0.6
        )
      );

    settings.rotateX =
      Math.max(
        -180,
        Math.min(
          180,
          threeDOrbitDrag.startRotateX +
          dy * 0.6
        )
      );

    repeat.dataset.threeDSettings =
      JSON.stringify(
        settings
      );

    renderThreeDExtrude(
      repeat
    );

    threeDRotateX.value =
      Math.round(
        settings.rotateX * 10
      ) / 10;

    threeDRotateY.value =
      Math.round(
        settings.rotateY * 10
      ) / 10;

    drawSelection();
    renderLayers();

    toolStatus.textContent =
      `3D Orbit: X ${Math.round(settings.rotateX)}° • Y ${Math.round(settings.rotateY)}°`;

    event.preventDefault();
    return;
  }

  if (
    pathRepeatGuideDrag &&
    pathRepeatGuideDrag.pointerId ===
      event.pointerId
  ) {
    const {
      repeat,
      guide
    } =
      pathRepeatGuideDrag;

    const snappedCanvas =
      snapPoint(
        pointerPosition(
          event
        ),
        [repeat]
      );

    const local =
      pathRepeatCanvasToGuideLocal(
        repeat,
        guide,
        snappedCanvas
      );

    if (
      pathRepeatGuideDrag.type ===
        "anchor"
    ) {
      const anchor =
        guide._anchors?.[
          pathRepeatGuideDrag.index
        ];

      if (anchor) {
        const dx =
          local.x -
          anchor.x;

        const dy =
          local.y -
          anchor.y;

        anchor.x =
          local.x;
        anchor.y =
          local.y;
        anchor.inX +=
          dx;
        anchor.inY +=
          dy;
        anchor.outX +=
          dx;
        anchor.outY +=
          dy;

        updatePathD(
          guide
        );
      }
    } else if (
      pathRepeatGuideDrag.type ===
        "control"
    ) {
      const anchor =
        guide._anchors?.[
          pathRepeatGuideDrag.index
        ];

      if (anchor) {
        if (
          pathRepeatGuideDrag.side ===
            "in"
        ) {
          anchor.inX =
            local.x;
          anchor.inY =
            local.y;
        } else {
          anchor.outX =
            local.x;
          anchor.outY =
            local.y;
        }

        updatePathD(
          guide
        );
      }
    } else if (
      pathRepeatGuideDrag.type ===
        "line"
    ) {
      if (
        pathRepeatGuideDrag.linePoint ===
          "start"
      ) {
        guide.setAttribute(
          "x1",
          local.x
        );
        guide.setAttribute(
          "y1",
          local.y
        );
      } else {
        guide.setAttribute(
          "x2",
          local.x
        );
        guide.setAttribute(
          "y2",
          local.y
        );
      }
    }

    persistPathRepeatGuide(
      repeat,
      guide
    );

    drawSelection();
    drawSnapGuides();
    syncPathRepeatPanel();

    toolStatus.textContent =
      "Repeat Along Path: guide updated";

    event.preventDefault();
    return;
  }

  if (
    radialRepeatCenterPick
  ) {
    const previewPoint =
      snapRadialRepeatCenterPoint(
        pointerPosition(event),
        radialRepeatCenterPick.sourceCenter,
        []
      );

    drawSnapGuides();

    toolStatus.textContent =
      `Radial Repeat: center ${Math.round(previewPoint.x)}, ${Math.round(previewPoint.y)}`;

    event.preventDefault();
    return;
  }

  if (
    radialRepeatCenterDrag &&
    isRadialRepeatEditingActive(
      radialRepeatCenterDrag.repeat ||
      selectedRadialRepeat()
    ) &&
    radialRepeatCenterDrag.pointerId ===
      event.pointerId
  ) {
    const repeat =
      radialRepeatCenterDrag.repeat ||
      selectedRadialRepeat();

    if (repeat) {
      const rawPoint =
        pointerPosition(
          event
        );

      const settings =
        normalizeRadialRepeatSettings(
          radialRepeatSettings(
            repeat
          ) || {}
        );

      const anchorCenter =
        (
          radialRepeatCenterDrag
            .anchorCenter &&
          Number.isFinite(
            radialRepeatCenterDrag
              .anchorCenter.x
          ) &&
          Number.isFinite(
            radialRepeatCenterDrag
              .anchorCenter.y
          )
        )
          ? radialRepeatCenterDrag
              .anchorCenter
          : {
              x:
                settings.anchorCenterX,
              y:
                settings.anchorCenterY
            };

      const anchorCenterCanvas =
        anchorCenter
          ? canvasPointFromLocal(
              repeat,
              anchorCenter.x,
              anchorCenter.y
            )
          : null;

      const snappedPointCanvas =
        snapRadialRepeatCenterPoint(
          rawPoint,
          anchorCenterCanvas,
          []
        );

      const snappedPointLocal =
        localPointFromCanvas(
          repeat,
          snappedPointCanvas
        );

      settings.centerX =
        snappedPointLocal.x;
      settings.centerY =
        snappedPointLocal.y;

      if (anchorCenter) {
        const dx =
          anchorCenter.x -
          settings.centerX;

        const dy =
          anchorCenter.y -
          settings.centerY;

        settings.radius =
          Math.hypot(
            dx,
            dy
          );

        settings.startAngle =
          Math.atan2(
            dy,
            dx
          ) *
          180 /
          Math.PI;
      }

      repeat.dataset.radialRepeatSettings =
        JSON.stringify(
          settings
        );

      renderRadialRepeat(
        repeat
      );

      drawSelection();
      drawSnapGuides();
      syncRadialRepeatPanel();

      const visibleRadialCenter =
        canvasPointFromLocal(
          repeat,
          settings.centerX,
          settings.centerY
        );

      toolStatus.textContent =
        `Radial Repeat: center ${Math.round(visibleRadialCenter.x)}, ${Math.round(visibleRadialCenter.y)} • radius ${Math.round(settings.radius)}`;
    }

    event.preventDefault();
    return;
  }


  const perspectivePosition =
    pointerPosition(
      event
    );

  if (
    perspective2Drag &&
    perspective2Drag.pointerId ===
      event.pointerId
  ) {
    updatePerspective2HandleDrag(
      perspectivePosition
    );

    event.preventDefault();
    return;
  }

  if (
    perspective2Draw &&
    perspective2Draw.pointerId ===
      event.pointerId
  ) {
    updatePerspective2Draw(
      perspectivePosition
    );

    event.preventDefault();
    return;
  }


  const position = pointerPosition(event);

  if (
    selectionPanDrag &&
    event.pointerId === selectionPanDrag.pointerId
  ) {
    zoomPanX =
      selectionPanDrag.startPanX +
      (event.clientX - selectionPanDrag.startClientX);

    zoomPanY =
      selectionPanDrag.startPanY +
      (event.clientY - selectionPanDrag.startClientY);

    applyZoomTransform();
    selectionQuickMenu.hidden = true;

    event.preventDefault();
    return;
  }

  if (
    activeTool === "freeDraw" &&
    freeDrawPointerId ===
      event.pointerId
  ) {
    updateFreeDrawStroke(
      position
    );

    event.preventDefault();
    return;
  }

  if (
    imageCropDrag &&
    imageCropDrag.pointerId ===
      event.pointerId
  ) {
    updateImageCropHandleDrag(
      position
    );

    event.preventDefault();
    return;
  }

  shapeBuilderAltHeld = event.altKey;

  if (activeTool === "shapeBuilder" && !shapeBuilderDrawing) {
    updateShapeBuilderHover(position);
    updateShapeBuilderSubtractCursor(event);
  }

  if (editDrag) {
    shiftDown = event.shiftKey;

    if (editDrag.type === "rotate") {
      updateGeometryHandleDrag(position);
      clearSnapGuides();
    } else {
      const snappedPosition = snapPoint(position, selected ? [selected] : []);
      updateGeometryHandleDrag(snappedPosition);
      drawSnapGuides();
    }

    return;
  }

  if (
    textCreateDrag &&
    event.pointerId === textCreateDrag.pointerId
  ) {
    const drag = textCreateDrag;
    textCreateDrag = null;

    if (svg.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }

    drag.guide.remove();

    const dx = drag.current.x - drag.start.x;
    const dy = drag.current.y - drag.start.y;
    const isArea = Math.hypot(dx, dy) > 6;

    const x = isArea ? Math.min(drag.start.x, drag.current.x) : drag.start.x;
    const y = isArea
      ? Math.min(drag.start.y, drag.current.y) + Math.max(24, Number(textFontSize.value || 32))
      : drag.start.y;

    const width = isArea ? Math.max(40, Math.abs(dx)) : 180;

    const element = createTextElement({ x, y }, isArea ? "area" : "point", width);
    setSelection([element], element);
    renderLayers();
    recordHistory();
    beginTextEditing(element);

    event.preventDefault();
    return;
  }

  if (shapeBuilderDrawing && activeTool === "shapeBuilder") {
    const last = shapeBuilderPoints[shapeBuilderPoints.length - 1];

    if (
      !last ||
      Math.hypot(position.x - last.x, position.y - last.y) >= 2
    ) {
      shapeBuilderPoints.push(position);
    }

    updateShapeBuilderHits();
    drawSelection();
    drawShapeBuilderStroke();
    return;
  }


  if (
    activeTool === "pen" &&
    !activePath &&
    !penPointerDown
  ) {
    updatePenContinuationHover(position);
  } else if (
    activeTool !== "pen"
  ) {
    clearPenContinuationPreview();
  }

  if (activeTool === "pen" && penPointerDown && penPendingAnchor && penDownPoint) {
    const dx = position.x - penDownPoint.x;
    const dy = position.y - penDownPoint.y;

    /* Illustrator-like: drag establishes opposing tangent handles. */
    penPendingAnchor.outX = penPendingAnchor.x + dx;
    penPendingAnchor.outY = penPendingAnchor.y + dy;
    penPendingAnchor.inX = penPendingAnchor.x - dx;
    penPendingAnchor.inY = penPendingAnchor.y - dy;

    updatePathD(activePath);
    drawSelection();
    return;
  }

  if (activeTool === "pen" && activePath && !penPointerDown && pathAnchors.length) {
    clearPenContinuationPreview();

    /* Preview next segment without committing an anchor. */
    const last =
      pathAnchors[
        pathAnchors.length - 1
      ];

    const angleResult =
      smartAngleSnapPoint(
        position,
        {
          x: last.x,
          y: last.y
        },
        45,
        4
      );

    const snappedPosition =
      snapPoint(
        angleResult.point,
        [activePath]
      );

    if (
      angleResult.snapped
    ) {
      pushSmartGuideLine(
        last.x,
        last.y,
        snappedPosition.x,
        snappedPosition.y,
        "angle"
      );

      pushSmartGuideLabel(
        (
          last.x +
          snappedPosition.x
        ) / 2,
        (
          last.y +
          snappedPosition.y
        ) / 2 -
          10 /
          Math.max(
            zoom,
            0.05
          ),
        `${((angleResult.angle % 360) + 360) % 360}°`,
        "angle"
      );
    }

    drawSnapGuides();
    const d = activePath.getAttribute("d") || "";
    const preview = document.querySelector("#penPreview") || svgEl("path", {
      id: "penPreview",
      fill: "none",
      stroke: "#7c3aed",
      "stroke-width": 1,
      "stroke-dasharray": "4 4",
      "pointer-events": "none"
    });

    if (!preview.parentNode) selectionOverlay.appendChild(preview);
    preview.setAttribute(
      "d",
      `M ${last.x} ${last.y} C ${last.outX} ${last.outY}, ${snappedPosition.x} ${snappedPosition.y}, ${snappedPosition.x} ${snappedPosition.y}`
    );
    return;
  }

  if (
    vertexMarquee &&
    activeTool === "vertex"
  ) {
    updateVertexMarquee(
      position
    );
    event.preventDefault();
    return;
  }

  if (marquee && marqueeStart) {
    const bounds = currentMarqueeBounds(position);

    const hits = [...art.querySelectorAll("[data-object='true']")]
      .filter(isLayerInteractive)
      .filter(element => shapeIntersectsMarquee(element, bounds));

    const nextSelection = marquee.additive
      ? [...new Set([...marquee.baseSelection, ...hits])]
      : hits;

    selectedItems = nextSelection;
    selected = nextSelection[nextSelection.length - 1] || null;

    drawSelection();
    drawMarquee(bounds);
    renderLayers();
    return;
  }

  if (pendingShape) {
    shiftDown = event.shiftKey;

    const snappedPosition = snapShapeCreationPoint(
      position,
      event.shiftKey,
      event.altKey
    );

    updatePendingShape(
      snappedPosition,
      event.shiftKey,
      event.altKey
    );

    if (
      snapSettings.smartGuides &&
      startPoint
    ) {
      currentSmartGuideData.labels =
        currentSmartGuideData.labels.filter(
          label =>
            label.kind !==
            "shape-measurement"
        );

      const width =
        Math.abs(
          snappedPosition.x -
          startPoint.x
        );

      const height =
        Math.abs(
          snappedPosition.y -
          startPoint.y
        );

      pushSmartGuideLabel(
        snappedPosition.x +
          14 /
          Math.max(
            zoom,
            0.05
          ),
        snappedPosition.y -
          12 /
          Math.max(
            zoom,
            0.05
          ),
        pendingShape.tagName ===
          "line"
          ? formatSmartDistance(
              Math.hypot(
                snappedPosition.x -
                  startPoint.x,
                snappedPosition.y -
                  startPoint.y
              )
            )
          : `${formatSmartDistance(width)} × ${formatSmartDistance(height)}`,
        "shape-measurement"
      );
    }

    drawSnapGuides();
    return;
  }

  if (
    [
      "rect",
      "ellipse",
      "triangle",
      "pentagon",
      "hexagon",
      "star",
      "line"
    ].includes(activeTool)
  ) {
    /*
     * Preview the exact snap target before the first click so the user can
     * see where the creation anchor will land.
     */
    snapPoint(position, []);
    drawSnapGuides();
  }

  if (dragging && selectedItems.length) {
    const rawDx = position.x - dragOffset.x;
    const rawDy = position.y - dragOffset.y;
    const snappedDelta = snapMoveDelta(rawDx, rawDy);
    const dx = snappedDelta.dx;
    const dy = snappedDelta.dy;

    dragOffset.originals.forEach(item => {
      if (
        perspective2State.visible &&
        item.element.dataset.perspective2 ===
          "true" &&
        item.element.dataset.perspective2Source
      ) {
        const currentTx =
          getTranslation(
            item.element
          );

        /*
         * Source coordinates are stored in canvas space, so derive the
         * movement from the original drag delta rather than accumulating.
         */
        const source =
          perspective2ShapeSourceData(
            item.element
          );

        if (
          source &&
          !item.perspectiveSource
        ) {
          item.perspectiveSource = {
            ...source
          };
        }

        if (
          item.perspectiveSource
        ) {
          const movedSource = {
            startX:
              Number(
                item.perspectiveSource
                  .startX
              ) + dx,
            startY:
              Number(
                item.perspectiveSource
                  .startY
              ) + dy,
            endX:
              Number(
                item.perspectiveSource
                  .endX
              ) + dx,
            endY:
              Number(
                item.perspectiveSource
                  .endY
              ) + dy,
            side:
              ["left", "right", "horizontal"].includes(
                item.perspectiveSource.side
              )
                ? item.perspectiveSource.side
                : "right"
          };

          setPerspective2ShapeSourceData(
            item.element,
            movedSource
          );

          item.element.dataset.tx =
            "0";

          item.element.dataset.ty =
            "0";

          perspective2ProjectedPathFromSource(
            item.element,
            movedSource
          );
        }
      } else {
        const tx = item.tx + dx;
        const ty = item.ty + dy;
        item.element.dataset.tx = tx;
        item.element.dataset.ty = ty;
        applyObjectTransform(item.element);
      }
    });

    const lockedCrossKeys =
      new Set();

    dragOffset.originals.forEach(
      item => {
        lockedCrossConstraintKeysForPath(
          item.element
        ).forEach(
          key =>
            lockedCrossKeys.add(
              key
            )
        );
      }
    );

    enforceDocumentGeometryConstraints(
      lockedCrossKeys
    );

    drawSelection();
    drawSnapGuides();
  }
});

svg.addEventListener("pointerleave", () => {
  if (
    !pendingShape &&
    [
      "rect",
      "ellipse",
      "triangle",
      "pentagon",
      "hexagon",
      "star",
      "line"
    ].includes(activeTool)
  ) {
    clearSnapGuides();
  }

  if (activeTool === "shapeBuilder") {
    shapeBuilderHoverRegion = null;
    clearShapeBuilderHover();
    document.querySelector("#shapeBuilderSubtractCursor")?.remove();
  }
});

svg.addEventListener("pointerup", event => {
  if (
    threeDOrbitDrag &&
    threeDOrbitDrag.pointerId ===
      event.pointerId
  ) {
    const dragState =
      threeDOrbitDrag;

    const repeat =
      dragState.repeat;

    threeDOrbitDrag =
      null;

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    svg.style.cursor =
      activeTool === "select"
        ? "default"
        : "crosshair";

    if (
      repeat?.isConnected
    ) {
      if (
        !dragState.moved
      ) {
        threeDSelectedFace =
          dragState.faceType;

        repeat.dataset.threeDSelectedFace =
          threeDSelectedFace;

        renderThreeDExtrude(
          repeat
        );

        syncAppearanceControlsToThreeDFace(
          repeat,
          threeDSelectedFace
        );

        drawSelection();

        toolStatus.textContent =
          `3D ${threeDSelectedFace} face selected — use the existing Fill/Stroke controls`;
      } else {
        const settings =
          normalizeThreeDSettings(
            threeDSettings(repeat) || {}
          );

        recordHistory({
          label:
            "3D Orbit Rotated",
          detail:
            `X ${Math.round(settings.rotateX)}°, Y ${Math.round(settings.rotateY)}°`
        });

        scheduleAutosave();
      }
    }

    event.preventDefault();
    return;
  }

  if (
    pathRepeatGuideDrag &&
    pathRepeatGuideDrag.pointerId ===
      event.pointerId
  ) {
    pathRepeatGuideDrag =
      null;

    clearSnapGuides();

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    recordHistory({
      label:
        "Path Repeat Guide Edited",
      detail:
        "Live guide path updated"
    });

    event.preventDefault();
    return;
  }

  if (
    radialRepeatCenterDrag &&
    isRadialRepeatEditingActive(
      radialRepeatCenterDrag.repeat ||
      selectedRadialRepeat()
    ) &&
    radialRepeatCenterDrag.pointerId ===
      event.pointerId
  ) {
    radialRepeatCenterDrag =
      null;

    clearSnapGuides();

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    recordHistory({
      label:
        "Radial Repeat Center Moved",
      detail:
        "Center and radius updated; anchor copy stayed fixed"
    });

    event.preventDefault();
    return;
  }


  if (
    perspective2Drag &&
    perspective2Drag.pointerId ===
      event.pointerId
  ) {
    endPerspective2HandleDrag();

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    event.preventDefault();
    return;
  }

  if (
    perspective2Draw &&
    perspective2Draw.pointerId ===
      event.pointerId
  ) {
    finishPerspective2Draw();

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    event.preventDefault();
    return;
  }


  clearSnapGuides();

  if (
    selectionPanDrag &&
    event.pointerId === selectionPanDrag.pointerId
  ) {
    selectionPanDrag = null;

    if (svg.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }

    svg.style.cursor = "default";
    renderSelectionQuickMenu();
    scheduleAutosave();

    event.preventDefault();
    return;
  }

  if (
    activeTool === "freeDraw" &&
    freeDrawPointerId ===
      event.pointerId
  ) {
    finishFreeDrawStroke();

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    event.preventDefault();
    return;
  }

  if (
    imageCropDrag &&
    imageCropDrag.pointerId ===
      event.pointerId
  ) {
    endImageCropHandleDrag();

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    event.preventDefault();
    return;
  }

  if (shapeBuilderDrawing && activeTool === "shapeBuilder") {
    finishShapeBuilderStroke();
    shapeBuilderAltHeld = event.altKey;
    updateShapeBuilderSubtractCursor(event);
    updateShapeBuilderHover(pointerPosition(event));
    return;
  }

  if (editDrag) {
    const completedEdit =
      editDrag;

    editDrag = null;

    if (
      completedEdit.type ===
        "rotate" &&
      selected
    ) {
      setLastRepeatAction({
        type:
          "rotate",
        delta:
          getRotation(
            selected
          ) -
          completedEdit
            .originalRotation
      });
    }

    if (
      completedEdit.type ===
        "resize" &&
      selected &&
      Number.isFinite(
        completedEdit.scaleX
      ) &&
      Number.isFinite(
        completedEdit.scaleY
      )
    ) {
      const currentScale =
        getObjectScale(
          selected
        );

      setLastRepeatAction({
        type:
          "scale",
        scaleX:
          Math.abs(
            completedEdit.scaleX
          ) >
            1e-9
            ? currentScale.x /
              completedEdit.scaleX
            : 1,
        scaleY:
          Math.abs(
            completedEdit.scaleY
          ) >
            1e-9
            ? currentScale.y /
              completedEdit.scaleY
            : 1
      });
    }

    updatePropertyControls();
    renderLayers();
    recordHistory(
      historyTransformLabel(
        completedEdit.type,
        selected
      )
    );
    return;
  }

  if (vertexMarquee) {
    vertexMarquee = null;

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    drawSelection();

    if (
      geometryConstraintsPanelRequested &&
      selectedConstraintVertexRefs()
        .length === 2
    ) {
      constraintMakerSelectionFromCurrentVertexSelection();
    }

    renderLayers();
    return;
  }

  if (marquee) {
    marquee = null;
    marqueeStart = null;
    drawSelection();
    renderLayers();
    return;
  }

  if (activeTool === "pen" && penPointerDown) {
    penPointerDown = false;
    penDownPoint = null;
    penPendingAnchor = null;
    drawSelection();
    return;
  }

  if (dragging) {
    const completedDrag =
      dragOffset;

    dragging = false;

    if (
      completedDrag
        ?.originals
        ?.length
    ) {
      const first =
        completedDrag
          .originals[0];

      const current =
        getTranslation(
          first.element
        );

      setLastRepeatAction({
        type:
          "move",
        dx:
          current.x -
          first.tx,
        dy:
          current.y -
          first.ty
      });
    }

    dragOffset = null;
    updatePropertyControls();
    recordHistory({
      label:
        selectedItems.length === 1
          ? `${historyObjectLabel(selected)} Translated`
          : `${selectedItems.length} Objects Translated`,
      detail: "Position changed"
    });
    return;
  }

  dragging = false;
  dragOffset = null;
});

svg.addEventListener("pointercancel", event => {
  if (
    threeDOrbitDrag &&
    threeDOrbitDrag.pointerId ===
      event.pointerId
  ) {
    threeDOrbitDrag =
      null;

    if (
      svg.hasPointerCapture(
        event.pointerId
      )
    ) {
      svg.releasePointerCapture(
        event.pointerId
      );
    }

    svg.style.cursor =
      activeTool === "select"
        ? "default"
        : "crosshair";
  }


  if (
    perspective2Drag?.pointerId ===
      event.pointerId
  ) {
    endPerspective2HandleDrag();
  }

  if (
    perspective2Draw?.pointerId ===
      event.pointerId
  ) {
    perspective2Draw =
      null;

    drawPerspective2Grid();
  }


  clearSnapGuides();

  if (
    imageCropDrag &&
    imageCropDrag.pointerId ===
      event.pointerId
  ) {
    endImageCropHandleDrag();
  }

  if (
    freeDrawPointerId ===
      event.pointerId
  ) {
    cancelFreeDrawStroke();
  }
});


/* ---------------- PATTERN FILLS ---------------- */

function patternSwatchById(
  id
) {
  return patternSwatches.find(
    swatch =>
      swatch.id === id
  ) || null;
}

function patternDataForElement(
  element
) {
  if (
    !element?.dataset.patternFill
  ) {
    return null;
  }

  try {
    const data =
      JSON.parse(
        element.dataset.patternFill
      );

    return data &&
      data.swatchId
      ? data
      : null;
  } catch {
    return null;
  }
}

function patternDefinitionId(
  element
) {
  if (
    !element.dataset.patternDefinitionId
  ) {
    patternCounter += 1;

    element.dataset.patternDefinitionId =
      `vs-pattern-${patternCounter}`;
  }

  return (
    element.dataset.patternDefinitionId
  );
}

function removePatternDefinition(
  element
) {
  const id =
    element?.dataset.patternDefinitionId;

  if (id) {
    paintDefs
      .querySelector(
        `#${CSS.escape(id)}`
      )
      ?.remove();
  }
}

function stripPatternCloneIdentity(
  root
) {
  if (!root) return;

  root.removeAttribute(
    "data-object"
  );

  root.removeAttribute(
    "id"
  );

  root
    .querySelectorAll(
      "[data-object], [id]"
    )
    .forEach(
      node => {
        node.removeAttribute(
          "data-object"
        );

        node.removeAttribute(
          "id"
        );
      }
    );
}

function patternMarkupFromSelection() {
  const items =
    selectedItems
      .filter(
        item =>
          item &&
          item.isConnected &&
          item.parentNode === art &&
          !isRasterImageElement(
            item
          )
      );

  if (!items.length) {
    return null;
  }

  const bounds =
    selectionUnionCanvasBounds();

  if (
    !bounds ||
    bounds.right -
      bounds.left <= 0 ||
    bounds.bottom -
      bounds.top <= 0
  ) {
    return null;
  }

  const wrapper =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  wrapper.setAttribute(
    "transform",
    `translate(${-bounds.left} ${-bounds.top})`
  );

  items.forEach(
    item => {
      const clone =
        item.cloneNode(
          true
        );

      stripPatternCloneIdentity(
        clone
      );

      wrapper.appendChild(
        clone
      );
    }
  );

  return {
    markup:
      wrapper.innerHTML,
    width:
      Math.max(
        1,
        bounds.right -
          bounds.left
      ),
    height:
      Math.max(
        1,
        bounds.bottom -
          bounds.top
      )
  };
}

function createPatternSwatchFromSelection() {
  const captured =
    patternMarkupFromSelection();

  if (!captured) {
    alert(
      "Select one or more vector objects to create a pattern."
    );

    return null;
  }

  patternCounter += 1;

  const swatch = {
    id:
      `pattern-swatch-${Date.now().toString(36)}-${patternCounter}`,
    name:
      `Pattern ${patternSwatches.length + 1}`,
    markup:
      captured.markup,
    width:
      captured.width,
    height:
      captured.height
  };

  patternSwatches.push(
    swatch
  );

  renderPatternSwatches();

  patternSwatch.value =
    swatch.id;

  updatePatternEditorVisuals();

  scheduleAutosave();

  toolStatus.textContent =
    `${swatch.name} created`;

  return swatch;
}

function currentPatternEditorData() {
  return {
    swatchId:
      patternSwatch.value ||
      "",
    scale:
      Number(
        patternScale.value
      ) || 100,
    rotation:
      Number(
        patternRotation.value
      ) || 0,
    spacingX:
      Number(
        patternSpacingX.value
      ) || 0,
    spacingY:
      Number(
        patternSpacingY.value
      ) || 0
  };
}

function ensurePatternDefinition(
  element,
  data =
    patternDataForElement(
      element
    )
) {
  if (
    !element ||
    !data
  ) {
    return null;
  }

  const swatch =
    patternSwatchById(
      data.swatchId
    );

  if (!swatch) {
    return null;
  }

  const id =
    patternDefinitionId(
      element
    );

  removePatternDefinition(
    element
  );

  const scale =
    Math.max(
      0.01,
      Number(
        data.scale
      ) / 100
    );

  const spacingX =
    Number(
      data.spacingX
    ) || 0;

  const spacingY =
    Number(
      data.spacingY
    ) || 0;

  const motifWidth =
    Math.max(
      0.1,
      swatch.width *
        scale
    );

  const motifHeight =
    Math.max(
      0.1,
      swatch.height *
        scale
    );

  /*
   * Spacing controls the repeat step, not the drawable motif bounds.
   * This allows negative spacing/overlap without clipping the motif.
   */
  const tileWidth =
    Math.max(
      motifWidth * 0.05,
      motifWidth *
        (
          1 +
          spacingX / 100
        )
    );

  const tileHeight =
    Math.max(
      motifHeight * 0.05,
      motifHeight *
        (
          1 +
          spacingY / 100
        )
    );

  const pattern =
    document.createElementNS(
      SVG_NS,
      "pattern"
    );

  pattern.id = id;

  pattern.setAttribute(
    "patternUnits",
    "userSpaceOnUse"
  );

  pattern.setAttribute(
    "patternContentUnits",
    "userSpaceOnUse"
  );

  pattern.setAttribute(
    "width",
    tileWidth
  );

  pattern.setAttribute(
    "height",
    tileHeight
  );

  const angle =
    Number(
      data.rotation
    ) || 0;

  if (angle) {
    pattern.setAttribute(
      "patternTransform",
      `rotate(${angle})`
    );
  }

  /*
   * SVG patterns clip drawing to the pattern tile. When the repeat step is
   * smaller than the motif (negative spacing), duplicate neighboring motifs
   * inside the same tile so the visible overlap is continuous at tile edges.
   */
  const horizontalCopies =
    tileWidth < motifWidth
      ? Math.ceil(
          motifWidth /
          tileWidth
        ) + 1
      : 1;

  const verticalCopies =
    tileHeight < motifHeight
      ? Math.ceil(
          motifHeight /
          tileHeight
        ) + 1
      : 1;

  for (
    let row =
      -verticalCopies;
    row <=
      verticalCopies;
    row += 1
  ) {
    for (
      let column =
        -horizontalCopies;
      column <=
        horizontalCopies;
      column += 1
    ) {
      const content =
        document.createElementNS(
          SVG_NS,
          "g"
        );

      content.setAttribute(
        "transform",
        [
          `translate(${column * tileWidth} ${row * tileHeight})`,
          `scale(${scale})`
        ].join(" ")
      );

      content.innerHTML =
        swatch.markup;

      content
        .querySelectorAll(
          "[data-object]"
        )
        .forEach(
          node =>
            node.removeAttribute(
              "data-object"
            )
        );

      pattern.appendChild(
        content
      );
    }
  }

  paintDefs.appendChild(
    pattern
  );

  return id;
}

function removePatternFillFromElement(
  element
) {
  if (!element) return;

  removePatternDefinition(
    element
  );

  delete element.dataset.patternFill;
  delete element.dataset.patternDefinitionId;
}

function applyPatternToElement(
  element,
  data
) {
  if (
    !element ||
    element.tagName ===
      "line" ||
    isRasterImageElement(
      element
    )
  ) {
    return;
  }

  removeGradientDefinition(
    element
  );

  delete element.dataset.gradient;
  delete element.dataset.gradientId;

  element.dataset.patternFill =
    JSON.stringify(
      data
    );

  const id =
    ensurePatternDefinition(
      element,
      data
    );

  if (!id) return;

  element.setAttribute(
    "fill",
    `url(#${id})`
  );

  if (
    element.dataset.compoundShape ===
      "true"
  ) {
    element
      .querySelectorAll(
        "path"
      )
      .forEach(
        child =>
          child.setAttribute(
            "fill",
            `url(#${id})`
          )
      );
  }
}

function restorePatternDefinitions() {
  art
    .querySelectorAll(
      "[data-pattern-fill]"
    )
    .forEach(
      element => {
        const data =
          patternDataForElement(
            element
          );

        if (data) {
          ensurePatternDefinition(
            element,
            data
          );
        }
      }
    );
}

function renderPatternSwatches() {
  const current =
    patternSwatch.value;

  patternSwatch.replaceChildren();

  if (
    !patternSwatches.length
  ) {
    const option =
      document.createElement(
        "option"
      );

    option.value = "";
    option.textContent =
      "No patterns yet";

    patternSwatch.appendChild(
      option
    );

    return;
  }

  patternSwatches.forEach(
    swatch => {
      const option =
        document.createElement(
          "option"
        );

      option.value =
        swatch.id;

      option.textContent =
        swatch.name;

      patternSwatch.appendChild(
        option
      );
    }
  );

  if (
    patternSwatchById(
      current
    )
  ) {
    patternSwatch.value =
      current;
  }
}

function patternPreviewSvgDataUrl(
  swatch,
  data
) {
  if (!swatch) return "";

  const scale =
    Math.max(
      0.1,
      Number(
        data.scale
      ) / 100
    );

  const spacingX =
    Number(
      data.spacingX
    ) || 0;

  const spacingY =
    Number(
      data.spacingY
    ) || 0;

  const tileW =
    Math.max(
      1,
      swatch.width *
        scale *
        (
          1 +
          spacingX / 100
        )
    );

  const tileH =
    Math.max(
      1,
      swatch.height *
        scale *
        (
          1 +
          spacingY / 100
        )
    );

  const motifW =
    Math.max(
      1,
      swatch.width *
        scale
    );

  const motifH =
    Math.max(
      1,
      swatch.height *
        scale
    );

  const copyX =
    tileW < motifW
      ? Math.ceil(
          motifW /
          tileW
        ) + 1
      : 1;

  const copyY =
    tileH < motifH
      ? Math.ceil(
          motifH /
          tileH
        ) + 1
      : 1;

  let previewMarkup =
    "";

  for (
    let row = -copyY;
    row <= copyY;
    row += 1
  ) {
    for (
      let column = -copyX;
      column <= copyX;
      column += 1
    ) {
      previewMarkup +=
        `<g transform="translate(${column * tileW} ${row * tileH}) scale(${scale})">${swatch.markup}</g>`;
    }
  }

  const svgText =
    `<svg xmlns="${SVG_NS}" width="180" height="90" viewBox="0 0 180 90"><defs><pattern id="p" patternUnits="userSpaceOnUse" width="${tileW}" height="${tileH}" patternTransform="rotate(${Number(data.rotation) || 0})">${previewMarkup}</pattern></defs><rect width="180" height="90" fill="url(#p)"/></svg>`;

  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      svgText
    )
  );
}

function updatePatternEditorVisuals() {
  const patternMode =
    fillType.value ===
      "pattern";

  patternEditor.classList.toggle(
    "hidden",
    !patternMode
  );

  const data =
    currentPatternEditorData();

  patternScaleValue.textContent =
    `${Math.round(data.scale)}%`;

  patternRotationValue.textContent =
    `${Math.round(data.rotation)}°`;

  patternSpacingXValue.textContent =
    `${Math.round(data.spacingX)}%`;

  patternSpacingYValue.textContent =
    `${Math.round(data.spacingY)}%`;

  const swatch =
    patternSwatchById(
      data.swatchId
    );

  if (swatch) {
    patternPreview.style.backgroundImage =
      `url("${patternPreviewSvgDataUrl(
        swatch,
        data
      )}")`;

    patternPreview.classList.remove(
      "pattern-preview-empty"
    );
  } else {
    patternPreview.style.backgroundImage =
      "none";

    patternPreview.classList.add(
      "pattern-preview-empty"
    );
  }
}

function syncPatternControlsFromElement(
  element
) {
  const data =
    patternDataForElement(
      element
    );

  if (!data) return false;

  fillType.value =
    "pattern";

  renderPatternSwatches();

  if (
    patternSwatchById(
      data.swatchId
    )
  ) {
    patternSwatch.value =
      data.swatchId;
  }

  patternScale.value =
    data.scale ?? 100;

  patternRotation.value =
    data.rotation ?? 0;

  patternSpacingX.value =
    data.spacingX ?? 0;

  patternSpacingY.value =
    data.spacingY ?? 0;

  updatePatternEditorVisuals();

  return true;
}

function applyPatternEditorToSelection(
  record = false
) {
  if (
    !selectedItems.length
  ) {
    return;
  }

  const data =
    currentPatternEditorData();

  if (
    !patternSwatchById(
      data.swatchId
    )
  ) {
    return;
  }

  selectedItems.forEach(
    item =>
      applyPatternToElement(
        item,
        data
      )
  );

  drawSelection();

  if (record) {
    recordHistory({
      label:
        "Pattern Fill Changed",
      detail:
        "Pattern swatch or repeat settings updated"
    });
  }
}

/* ---------------- GRADIENT FILLS ---------------- */

let gradientCounter = 0;
let patternCounter = 0;
let patternSwatches = [];

function gradientDataForElement(element) {
  if (!element?.dataset.gradient) return null;
  try {
    return JSON.parse(element.dataset.gradient);
  } catch {
    return null;
  }
}

function gradientIdForElement(element) {
  if (!element.dataset.gradientId) {
    gradientCounter += 1;
    element.dataset.gradientId = `vs-gradient-${gradientCounter}`;
  }
  return element.dataset.gradientId;
}

function removeGradientDefinition(element) {
  const id = element?.dataset.gradientId;
  if (!id) return;
  paintDefs.querySelector(`#${CSS.escape(id)}`)?.remove();
}

function gradientVectorFromAngle(angleDegrees) {
  const angle = Number(angleDegrees || 0) * Math.PI / 180;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  return {
    x1: 50 - dx * 50,
    y1: 50 - dy * 50,
    x2: 50 + dx * 50,
    y2: 50 + dy * 50
  };
}

function ensureGradientDefinition(element, data) {
  const id = gradientIdForElement(element);
  removeGradientDefinition(element);

  const gradient = document.createElementNS(
    SVG_NS,
    data.type === "radial" ? "radialGradient" : "linearGradient"
  );

  gradient.id = id;

  if (data.type === "linear") {
    const v = gradientVectorFromAngle(data.angle);
    gradient.setAttribute("x1", `${v.x1}%`);
    gradient.setAttribute("y1", `${v.y1}%`);
    gradient.setAttribute("x2", `${v.x2}%`);
    gradient.setAttribute("y2", `${v.y2}%`);
  } else {
    gradient.setAttribute("cx", `${data.centerX}%`);
    gradient.setAttribute("cy", `${data.centerY}%`);
    gradient.setAttribute("r", `${data.radius}%`);
    gradient.setAttribute("fx", `${data.centerX}%`);
    gradient.setAttribute("fy", `${data.centerY}%`);
  }

  const start = document.createElementNS(SVG_NS, "stop");
  start.setAttribute("offset", `${data.startOffset}%`);
  start.setAttribute("stop-color", data.startColor);

  const end = document.createElementNS(SVG_NS, "stop");
  end.setAttribute("offset", `${data.endOffset}%`);
  end.setAttribute("stop-color", data.endColor);

  gradient.append(start, end);
  paintDefs.appendChild(gradient);
  return id;
}

function applyGradientToElement(element, data) {
  if (!element || element.tagName === "line") return;

  removePatternFillFromElement(element);
  element.dataset.gradient = JSON.stringify(data);
  const id = ensureGradientDefinition(element, data);
  element.setAttribute("fill", `url(#${id})`);

  if (element.dataset.compoundShape === "true") {
    element.querySelectorAll("path").forEach(child => {
      child.setAttribute("fill", `url(#${id})`);
    });
  }
}

function applySolidFillToElement(element, color) {
  if (!element || element.tagName === "line") return;

  removeGradientDefinition(element);
  delete element.dataset.gradient;
  delete element.dataset.gradientId;
  removePatternFillFromElement(element);
  element.setAttribute("fill", color);

  if (element.dataset.compoundShape === "true") {
    element.querySelectorAll("path").forEach(child => {
      child.setAttribute("fill", color);
    });
  }
}

function currentGradientEditorData() {
  return {
    type: fillType.value,
    startColor: gradientStart.value,
    endColor: gradientEnd.value,
    startOffset: Number(gradientStartOffset.value),
    endOffset: Number(gradientEndOffset.value),
    angle: Number(gradientAngle.value),
    centerX: Number(gradientCenterX.value),
    centerY: Number(gradientCenterY.value),
    radius: Number(gradientRadius.value)
  };
}

function updateGradientEditorVisuals() {
  const data = currentGradientEditorData();

  const gradientMode =
    fillType.value === "linear" ||
    fillType.value === "radial";

  gradientEditor.classList.toggle(
    "hidden",
    !gradientMode
  );

  linearGradientControls.classList.toggle(
    "hidden",
    fillType.value !== "linear"
  );

  radialGradientControls.classList.toggle(
    "hidden",
    fillType.value !== "radial"
  );

  updatePatternEditorVisuals();

  gradientStartOffsetValue.textContent = `${data.startOffset}%`;
  gradientEndOffsetValue.textContent = `${data.endOffset}%`;
  gradientAngleValue.textContent = `${data.angle}°`;
  gradientCenterXValue.textContent = `${data.centerX}%`;
  gradientCenterYValue.textContent = `${data.centerY}%`;
  gradientRadiusValue.textContent = `${data.radius}%`;

  gradientPreview.style.background =
    data.type === "radial"
      ? `radial-gradient(circle at ${data.centerX}% ${data.centerY}%, ${data.startColor} ${data.startOffset}%, ${data.endColor} ${data.endOffset}%)`
      : `linear-gradient(${data.angle}deg, ${data.startColor} ${data.startOffset}%, ${data.endColor} ${data.endOffset}%)`;

  syncColorTrigger("gradientStart", gradientStart.value);
  syncColorTrigger("gradientEnd", gradientEnd.value);
}

function syncGradientControlsFromElement(element) {
  const data = gradientDataForElement(element);

  if (!data) {
    fillType.value = "solid";
    updateGradientEditorVisuals();
    return;
  }

  fillType.value = data.type || "linear";
  gradientStart.value = data.startColor || "#7c3aed";
  gradientEnd.value = data.endColor || "#22d3ee";
  gradientStartOffset.value = data.startOffset ?? 0;
  gradientEndOffset.value = data.endOffset ?? 100;
  gradientAngle.value = data.angle ?? 0;
  gradientCenterX.value = data.centerX ?? 50;
  gradientCenterY.value = data.centerY ?? 50;
  gradientRadius.value = data.radius ?? 50;
  updateGradientEditorVisuals();
}

function applyGradientEditorToSelection(record = false) {
  if (!selectedItems.length) return;

  if (fillType.value === "solid") {
    selectedItems.forEach(item => applySolidFillToElement(item, fill.value));
  } else if (fillType.value === "pattern") {
    applyPatternEditorToSelection(record);
    return;
  } else {
    const data = currentGradientEditorData();
    selectedItems.forEach(item => applyGradientToElement(item, data));
  }

  drawSelection();
  if (record) recordHistory();
}

function restoreGradientDefinitions() {
  paintDefs.innerHTML = "";
  gradientCounter = 0;

  art.querySelectorAll("[data-gradient]").forEach(element => {
    const data = gradientDataForElement(element);
    if (data) ensureGradientDefinition(element, data);
  });

  restorePatternDefinitions();
  restoreImageCropClips();
}

/* ---------------- APPEARANCE ---------------- */

function normalizeDashPattern(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const parts = text.split(/[,\s]+/).map(Number).filter(Number.isFinite).map(v => Math.max(0, v));
  if (!parts.length || parts.every(v => v === 0)) return "";
  return parts.join(" ");
}


const STROKE_PROFILE_NAMES = [
  "uniform",
  "taper-both",
  "taper-start",
  "taper-end",
  "bulge",
  "hourglass",
  "brush"
];

function normalizeStrokeProfile(value) {
  return STROKE_PROFILE_NAMES.includes(value)
    ? value
    : "uniform";
}

function strokeProfileMultiplier(
  profile,
  t
) {
  const p =
    normalizeStrokeProfile(
      profile
    );

  const x =
    Math.max(
      0,
      Math.min(1, t)
    );

  if (p === "taper-both") {
    return Math.max(
      0.04,
      Math.sin(
        Math.PI * x
      )
    );
  }

  if (p === "taper-start") {
    return 0.04 +
      0.96 *
      Math.pow(x, 0.72);
  }

  if (p === "taper-end") {
    return 0.04 +
      0.96 *
      Math.pow(
        1 - x,
        0.72
      );
  }

  if (p === "bulge") {
    return 0.55 +
      0.85 *
      Math.sin(
        Math.PI * x
      );
  }

  if (p === "hourglass") {
    return 0.55 +
      0.7 *
      Math.abs(
        2 * x - 1
      );
  }

  if (p === "brush") {
    const first =
      Math.exp(
        -Math.pow(
          (x - 0.43) / 0.23,
          2
        )
      );

    const second =
      Math.exp(
        -Math.pow(
          (x - 0.78) / 0.30,
          2
        )
      );

    return 0.28 +
      0.85 * first +
      0.34 * second;
  }

  return 1;
}

function strokeProfileEligible(
  element
) {
  return Boolean(
    element &&
    element.parentNode === art &&
    [
      "path",
      "line",
      "polyline",
      "polygon",
      "rect",
      "ellipse",
      "circle"
    ].includes(
      element.tagName
    ) &&
    typeof element.getTotalLength ===
      "function" &&
    typeof element.getPointAtLength ===
      "function"
  );
}

function strokeProfileIdFor(
  element
) {
  if (!element.dataset.strokeProfileId) {
    element.dataset.strokeProfileId =
      `profile-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  return element.dataset.strokeProfileId;
}

function removeStrokeProfileOverlay(
  element
) {
  if (!element) return;

  const id =
    element.dataset.strokeProfileId;

  if (id) {
    art
      .querySelectorAll(
        `[data-stroke-profile-owner="${CSS.escape(id)}"]`
      )
      .forEach(overlay =>
        overlay.remove()
      );
  }

  element.style.strokeOpacity =
    "";
}

function strokeProfileOutlineD(
  element,
  profile,
  baseWidth
) {
  let totalLength = 0;

  try {
    totalLength =
      element.getTotalLength();
  } catch {
    return "";
  }

  if (
    !Number.isFinite(totalLength) ||
    totalLength <= 0.001
  ) {
    return "";
  }

  const sampleCount =
    Math.max(
      32,
      Math.min(
        180,
        Math.ceil(
          totalLength / 4
        )
      )
    );

  const left = [];
  const right = [];
  const epsilon =
    Math.max(
      totalLength / 1200,
      0.01
    );

  for (
    let index = 0;
    index <= sampleCount;
    index += 1
  ) {
    const t =
      index / sampleCount;

    const distance =
      totalLength * t;

    const point =
      element.getPointAtLength(
        distance
      );

    const before =
      element.getPointAtLength(
        Math.max(
          0,
          distance - epsilon
        )
      );

    const after =
      element.getPointAtLength(
        Math.min(
          totalLength,
          distance + epsilon
        )
      );

    let dx =
      after.x - before.x;

    let dy =
      after.y - before.y;

    const magnitude =
      Math.hypot(dx, dy) || 1;

    dx /= magnitude;
    dy /= magnitude;

    const nx = -dy;
    const ny = dx;

    const width =
      Math.max(
        0,
        baseWidth *
          strokeProfileMultiplier(
            profile,
            t
          )
      );

    const half =
      width / 2;

    left.push({
      x: point.x + nx * half,
      y: point.y + ny * half
    });

    right.push({
      x: point.x - nx * half,
      y: point.y - ny * half
    });
  }

  if (
    left.length < 2 ||
    right.length < 2
  ) {
    return "";
  }

  return [
    `M ${left[0].x} ${left[0].y}`,
    ...left.slice(1).map(
      point =>
        `L ${point.x} ${point.y}`
    ),
    ...right
      .slice()
      .reverse()
      .map(
        point =>
          `L ${point.x} ${point.y}`
      ),
    "Z"
  ].join(" ");
}

function createStrokeProfileOverlay(
  element
) {
  if (!strokeProfileEligible(element)) {
    return null;
  }

  const profile =
    normalizeStrokeProfile(
      element.dataset.strokeProfile
    );

  if (profile === "uniform") {
    return null;
  }

  const strokeColor =
    element.getAttribute("stroke");

  const width =
    Number(
      element.getAttribute(
        "stroke-width"
      )
    ) || 0;

  if (
    !strokeColor ||
    strokeColor === "none" ||
    width <= 0
  ) {
    return null;
  }

  const d =
    strokeProfileOutlineD(
      element,
      profile,
      width
    );

  if (!d) return null;

  const overlay =
    document.createElementNS(
      SVG_NS,
      "path"
    );

  const id =
    strokeProfileIdFor(
      element
    );

  overlay.dataset.strokeProfileOverlay =
    "true";

  overlay.dataset.strokeProfileOwner =
    id;

  overlay.setAttribute(
    "d",
    d
  );

  overlay.setAttribute(
    "fill",
    strokeColor
  );

  overlay.setAttribute(
    "fill-opacity",
    element.getAttribute(
      "stroke-opacity"
    ) || "1"
  );

  overlay.setAttribute(
    "stroke",
    "none"
  );

  overlay.setAttribute(
    "pointer-events",
    "none"
  );

  const transform =
    element.getAttribute(
      "transform"
    );

  if (transform) {
    overlay.setAttribute(
      "transform",
      transform
    );
  }

  return overlay;
}

function refreshStrokeProfile(
  element
) {
  if (!element) return;

  removeStrokeProfileOverlay(
    element
  );

  const profile =
    normalizeStrokeProfile(
      element.dataset.strokeProfile
    );

  element.dataset.strokeProfile =
    profile;

  if (
    profile === "uniform" ||
    !strokeProfileEligible(element)
  ) {
    return;
  }

  const overlay =
    createStrokeProfileOverlay(
      element
    );

  if (!overlay) return;

  element.style.strokeOpacity =
    "0";

  element.insertAdjacentElement(
    "afterend",
    overlay
  );
}

function refreshAllStrokeProfiles() {
  art
    .querySelectorAll(
      ':scope > [data-stroke-profile-overlay="true"]'
    )
    .forEach(overlay =>
      overlay.remove()
    );

  art
    .querySelectorAll(
      ':scope > [data-object="true"]'
    )
    .forEach(element => {
      element.style.strokeOpacity =
        "";

      if (
        normalizeStrokeProfile(
          element.dataset.strokeProfile
        ) !== "uniform"
      ) {
        refreshStrokeProfile(
          element
        );
      }
    });
}

function setStrokeProfileOnSelection(
  profile,
  {
    record = true
  } = {}
) {
  const normalized =
    normalizeStrokeProfile(
      profile
    );

  strokeProfile.value =
    normalized;

  document
    .querySelectorAll(
      "[data-stroke-profile]"
    )
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.strokeProfile ===
          normalized
      );
    });

  if (!selectedItems.length) {
    return;
  }

  let applied = 0;

  selectedItems.forEach(item => {
    if (
      !strokeProfileEligible(
        item
      )
    ) {
      return;
    }

    item.dataset.strokeProfile =
      normalized;

    refreshStrokeProfile(
      item
    );

    applied += 1;
  });

  drawSelection();

  if (
    record &&
    applied
  ) {
    recordHistory({
      label: "Stroke Profile Changed",
      detail:
        normalized
          .replace(/-/g, " ")
          .replace(
            /\b\w/g,
            char =>
              char.toUpperCase()
          )
    });
  }

  if (
    selectedItems.length &&
    !applied
  ) {
    toolStatus.textContent =
      "Stroke profiles are available for vector geometry, not groups or text.";
  }
}

strokeProfile.addEventListener(
  "change",
  () => {
    setStrokeProfileOnSelection(
      strokeProfile.value
    );
  }
);

document
  .querySelectorAll(
    "[data-stroke-profile]"
  )
  .forEach(button => {
    button.addEventListener(
      "click",
      () => {
        setStrokeProfileOnSelection(
          button.dataset.strokeProfile
        );
      }
    );
  });


function applyAdvancedStroke(element) {
  if (!element) return;
  element.setAttribute("stroke-linecap", strokeCap.value);
  element.setAttribute("stroke-linejoin", strokeJoin.value);
  element.setAttribute("stroke-miterlimit", Math.max(1, Number(strokeMiterLimit.value) || 4));
  const dash = normalizeDashPattern(strokeDash.value);
  if (dash) element.setAttribute("stroke-dasharray", dash);
  else element.removeAttribute("stroke-dasharray");
  element.setAttribute("stroke-dashoffset", Number(strokeDashOffset.value) || 0);

  if (element.dataset.compoundShape === "true") {
    element.querySelectorAll("path").forEach(child => {
      child.setAttribute("stroke-linecap", strokeCap.value);
      child.setAttribute("stroke-linejoin", strokeJoin.value);
      child.setAttribute("stroke-miterlimit", Math.max(1, Number(strokeMiterLimit.value) || 4));
      if (dash) child.setAttribute("stroke-dasharray", dash);
      else child.removeAttribute("stroke-dasharray");
      child.setAttribute("stroke-dashoffset", Number(strokeDashOffset.value) || 0);
    });
  }
}

function updateAdvancedStrokeLabels() {
  strokeDashOffsetValue.textContent = `${strokeDashOffset.value} px`;
  updateAppRangeProgress(strokeDashOffset);
}


function clampAppearanceNumber(
  control,
  value
) {
  const fallback =
    Number(control.value) || 0;

  const number =
    Number(value);

  if (!Number.isFinite(number)) {
    return fallback;
  }

  const min =
    Number(control.min);

  const max =
    Number(control.max);

  return Math.min(
    Number.isFinite(max)
      ? max
      : number,
    Math.max(
      Number.isFinite(min)
        ? min
        : number,
      number
    )
  );
}

function updateAppRangeProgress(
  range
) {
  if (!range) return;

  const min =
    Number(range.min) || 0;

  const max =
    Number(range.max) || 100;

  const value =
    Number(range.value) || 0;

  const percent =
    max === min
      ? 0
      : (
          (value - min) /
          (max - min)
        ) * 100;

  range.style.setProperty(
    "--range-progress",
    `${Math.max(0, Math.min(100, percent))}%`
  );
}

function syncAppearanceNumericFields() {
  fillOpacityNumber.value =
    fillOpacity.value;

  strokeOpacityNumber.value =
    strokeOpacity.value;

  strokeWidthNumber.value =
    strokeWidth.value;

  [
    fillOpacity,
    strokeWidth,
    strokeOpacity,
    strokeDashOffset
  ].forEach(
    updateAppRangeProgress
  );
}

function bindAppearanceNumber(
  numberInput,
  rangeInput
) {
  const applyNumber = (
    commit = false
  ) => {
    const value =
      clampAppearanceNumber(
        rangeInput,
        numberInput.value
      );

    rangeInput.value =
      String(value);

    numberInput.value =
      rangeInput.value;

    updateAppRangeProgress(
      rangeInput
    );

    syncAppearance(
      rangeInput
    );

    if (commit) {
      recordHistory();
    }
  };

  numberInput.addEventListener(
    "input",
    () => applyNumber(false)
  );

  numberInput.addEventListener(
    "change",
    () => applyNumber(true)
  );

  numberInput.addEventListener(
    "keydown",
    event => {
      if (event.key === "Enter") {
        event.preventDefault();
        numberInput.blur();
      }
    }
  );
}

bindAppearanceNumber(
  fillOpacityNumber,
  fillOpacity
);

bindAppearanceNumber(
  strokeWidthNumber,
  strokeWidth
);

bindAppearanceNumber(
  strokeOpacityNumber,
  strokeOpacity
);



function appearanceEditableNodes(
  root
) {
  if (!root) return [];

  const nodes = [];

  const visit =
    node => {
      if (!node) return;

      const tag =
        node.tagName?.toLowerCase();

      if (
        tag &&
        ![
          "g",
          "defs",
          "clippath",
          "mask",
          "pattern",
          "lineargradient",
          "radialgradient",
          "stop"
        ].includes(tag)
      ) {
        nodes.push(node);
      }

      [
        ...node.children
      ].forEach(
        visit
      );
    };

  visit(root);

  return nodes;
}

function firstAppearanceEditableNode(
  root
) {
  if (!root) return null;

  if (
    !isGroup(root)
  ) {
    return root;
  }

  return (
    appearanceEditableNodes(root)[0] ||
    root
  );
}

function applyAppearanceControlToNode(
  node,
  source
) {
  if (!node) return;

  const tag =
    node.tagName?.toLowerCase();

  const fillablePath =
    tag === "path" &&
    node.dataset.closed === "true";

  if (
    source === fill ||
    source === topFill
  ) {
    if (
      tag !== "line" &&
      (
        tag !== "path" ||
        fillablePath
      )
    ) {
      fillType.value =
        "solid";

      applySolidFillToElement(
        node,
        fill.value
      );
    }
  }

  if (
    source === fillOpacity
  ) {
    node.setAttribute(
      "fill-opacity",
      Number(
        fillOpacity.value
      ) / 100
    );
  }

  if (
    source === stroke ||
    source === topStroke
  ) {
    node.setAttribute(
      "stroke",
      stroke.value
    );
  }

  if (
    source === strokeOpacity
  ) {
    node.setAttribute(
      "stroke-opacity",
      Number(
        strokeOpacity.value
      ) / 100
    );
  }

  if (
    source === strokeWidth ||
    source === topStrokeWidth
  ) {
    node.setAttribute(
      "stroke-width",
      strokeWidth.value
    );
  }

  if (
    source === strokeCap ||
    source === strokeJoin ||
    source === strokeMiterLimit ||
    source === strokeDash ||
    source === strokeDashOffset
  ) {
    applyAdvancedStroke(
      node
    );
  }

  if (
    node.dataset.strokeProfile &&
    node.dataset.strokeProfile !==
      "uniform"
  ) {
    refreshStrokeProfile(
      node
    );
  }
}



function updateThreeDSavedAppearance(
  repeat,
  source
) {
  if (!isThreeDExtrude(repeat)) {
    return false;
  }

  const sourceData =
    threeDSourceData(
      repeat
    );

  if (!sourceData) {
    return false;
  }

  const sourceElement =
    createElementFromProject(
      sourceData,
      false
    );

  const nodes =
    isGroup(sourceElement)
      ? appearanceEditableNodes(
          sourceElement
        )
      : [sourceElement];

  nodes.forEach(
    node =>
      applyAppearanceControlToNode(
        node,
        source
      )
  );

  repeat.dataset.threeDSource =
    JSON.stringify(
      serializeElementForProject(
        sourceElement
      )
    );

  renderThreeDExtrude(
    repeat
  );

  return true;
}

function updatePathRepeatSavedAppearance(
  repeat,
  source
) {
  if (!isPathRepeat(repeat)) {
    return false;
  }

  const sourceData =
    pathRepeatSourceData(repeat);

  if (!sourceData) {
    return false;
  }

  const sourceElement =
    createElementFromProject(
      sourceData,
      false
    );

  const sourceNodes =
    isGroup(sourceElement)
      ? appearanceEditableNodes(
          sourceElement
        )
      : [sourceElement];

  sourceNodes.forEach(
    node =>
      applyAppearanceControlToNode(
        node,
        source
      )
  );

  repeat.dataset.pathRepeatSource =
    JSON.stringify(
      serializeElementForProject(
        sourceElement
      )
    );

  renderPathRepeat(repeat);

  return true;
}

function updateRadialRepeatSavedAppearance(
  repeat,
  source
) {
  if (
    !isRadialRepeat(repeat)
  ) {
    return false;
  }

  const sourceData =
    radialRepeatSourceData(
      repeat
    );

  if (!sourceData) {
    return false;
  }

  const sourceElement =
    createElementFromProject(
      sourceData,
      false
    );

  const sourceNodes =
    isGroup(sourceElement)
      ? appearanceEditableNodes(
          sourceElement
        )
      : [sourceElement];

  sourceNodes.forEach(
    node =>
      applyAppearanceControlToNode(
        node,
        source
      )
  );

  repeat.dataset.radialRepeatSource =
    JSON.stringify(
      serializeElementForProject(
        sourceElement
      )
    );

  renderRadialRepeat(
    repeat
  );

  return true;
}

function syncAppearance(source) {
  /*
   * A selected 3D face is the exclusive appearance target for
   * Fill / Stroke / Stroke Width while the 3D editor is active.
   */
  const selected3D =
    selectedThreeDExtrude();

  const isThreeDFaceAppearanceControl =
    source === fill ||
    source === topFill ||
    source === stroke ||
    source === topStroke ||
    source === strokeWidth ||
    source === topStrokeWidth;

  if (
    selected3D &&
    threeDPanelRequested &&
    threeDSelectedFace &&
    isThreeDFaceAppearanceControl
  ) {
    if (source === fill) {
      topFill.value =
        fill.value;
    }

    if (source === topFill) {
      fill.value =
        topFill.value;
    }

    if (source === stroke) {
      topStroke.value =
        stroke.value;
    }

    if (source === topStroke) {
      stroke.value =
        topStroke.value;
    }

    if (source === strokeWidth) {
      topStrokeWidth.value =
        strokeWidth.value;
    }

    if (source === topStrokeWidth) {
      strokeWidth.value =
        topStrokeWidth.value;
    }

    strokeWidthNumber.value =
      strokeWidth.value;

    strokeValue.textContent =
      `${strokeWidth.value} px`;

    applyAppearanceControlToThreeDFace(
      selected3D,
      threeDSelectedFace,
      source
    );

    return;
  }

  if (source === fillOpacity) {
    fillOpacityNumber.value =
      fillOpacity.value;
    updateAppRangeProgress(
      fillOpacity
    );
  }

  if (
    source === strokeWidth ||
    source === topStrokeWidth
  ) {
    strokeWidthNumber.value =
      strokeWidth.value;
    updateAppRangeProgress(
      strokeWidth
    );
  }

  if (source === strokeOpacity) {
    strokeOpacityNumber.value =
      strokeOpacity.value;
    updateAppRangeProgress(
      strokeOpacity
    );
  }

  if (source === fill) topFill.value = fill.value;
  if (source === topFill) fill.value = topFill.value;
  if (source === stroke) topStroke.value = stroke.value;
  if (source === topStroke) stroke.value = topStroke.value;
  if (source === strokeWidth) topStrokeWidth.value = strokeWidth.value;
  if (source === topStrokeWidth) strokeWidth.value = topStrokeWidth.value;

  strokeValue.textContent = `${strokeWidth.value} px`;
  fillOpacityValue.textContent = `${fillOpacity.value}%`;
  strokeOpacityValue.textContent = `${strokeOpacity.value}%`;

  if (!selectedItems.length) return;

  selectedItems.forEach(
    item => {
      /*
       * A live radial repeat needs its serialized source updated as well
       * as the currently rendered children, otherwise the next repeat
       * rerender would restore the old appearance.
       */
      if (
        updateRadialRepeatSavedAppearance(
          item,
          source
        ) ||
        updatePathRepeatSavedAppearance(
          item,
          source
        ) ||
        updateThreeDSavedAppearance(
          item,
          source
        )
      ) {
        return;
      }

      const targets =
        isGroup(item)
          ? appearanceEditableNodes(
              item
            )
          : [item];

      targets.forEach(
        node =>
          applyAppearanceControlToNode(
            node,
            source
          )
      );
    }
  );

  if (
    pathRepeatShapeEdit &&
    selectedItems.includes(
      pathRepeatShapeEdit.proxy
    )
  ) {
    syncPathRepeatSourceFromProxy();
  }

  updateGradientEditorVisuals();
  drawSelection();
  renderLayers();
}

[fill, stroke, strokeWidth, fillOpacity, strokeOpacity, topFill, topStroke, topStrokeWidth, strokeCap, strokeJoin, strokeMiterLimit, strokeDash, strokeDashOffset].forEach(control => {
  control.addEventListener("input", () => {
    updateAdvancedStrokeLabels();
    syncAppearance(control);
  });
  control.addEventListener("change", () => {
    updateAdvancedStrokeLabels();
    recordHistory();
  });
});

document.querySelectorAll("[data-dash-preset]").forEach(button => {
  button.addEventListener("click", () => {
    strokeDash.value = button.dataset.dashPreset || "";
    syncAppearance(strokeDash);
    recordHistory();
  });
});

fillType.addEventListener("change", () => {
  updateGradientEditorVisuals();

  if (
    fillType.value !== "pattern" ||
    patternSwatch.value
  ) {
    applyGradientEditorToSelection(true);
  }
});

createPatternFromSelectionButton.addEventListener(
  "click",
  () => {
    createPatternSwatchFromSelection();
  }
);

patternSwatch.addEventListener(
  "change",
  () => {
    updatePatternEditorVisuals();
    applyPatternEditorToSelection(true);
  }
);

[
  patternScale,
  patternRotation,
  patternSpacingX,
  patternSpacingY
].forEach(control => {
  control.addEventListener(
    "input",
    () => {
      updatePatternEditorVisuals();
      applyPatternEditorToSelection(false);
    }
  );

  control.addEventListener(
    "change",
    () => {
      updatePatternEditorVisuals();
      applyPatternEditorToSelection(true);
    }
  );
});

[
  gradientStart,
  gradientEnd,
  gradientStartOffset,
  gradientEndOffset,
  gradientAngle,
  gradientCenterX,
  gradientCenterY,
  gradientRadius
].forEach(control => {
  control.addEventListener("input", () => {
    updateGradientEditorVisuals();
    applyGradientEditorToSelection(false);
  });

  control.addEventListener("change", () => {
    updateGradientEditorVisuals();
    applyGradientEditorToSelection(true);
  });
});

function cleanTransformNumber(value) {
  if (!Number.isFinite(value)) return "";
  const rounded = Math.round(value * 1000) / 1000;
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

function selectedTransformMetrics() {
  if (!selected || selectedItems.length !== 1) return null;

  const box =
    editableLocalBounds(
      selected
    );
  const scale = getObjectScale(selected);
  const bounds = elementCanvasBounds(selected);

  return {
    x: bounds.left,
    y: bounds.top,
    width: Math.abs(box.width * scale.x),
    height: Math.abs(box.height * scale.y),
    rotation: getRotation(selected),
    scaleX: scale.x * 100,
    scaleY: scale.y * 100,
    baseWidth: Math.max(Math.abs(box.width), 1e-9),
    baseHeight: Math.max(Math.abs(box.height), 1e-9)
  };
}

function updateTransformPanel() {
  const metrics = selectedTransformMetrics();
  transformPanelUpdating = true;

  if (!metrics) {
    transformControls.hidden = true;
    transformEmptyState.hidden = false;
    transformEmptyState.textContent =
      selectedItems.length > 1
        ? "Transform fields are available for one object at a time."
        : "Select one object to edit its transform.";
    transformPanelUpdating = false;
    return;
  }

  transformControls.hidden = false;
  transformEmptyState.hidden = true;

  transformX.value = cleanTransformNumber(metrics.x);
  transformY.value = cleanTransformNumber(metrics.y);
  transformWidth.value = cleanTransformNumber(metrics.width);
  transformHeight.value = cleanTransformNumber(metrics.height);
  transformRotation.value = cleanTransformNumber(metrics.rotation);
  transformScaleX.value = cleanTransformNumber(metrics.scaleX);
  transformScaleY.value = cleanTransformNumber(metrics.scaleY);

  transformLockAspect.classList.toggle("active", transformAspectLocked);
  transformLockAspect.setAttribute(
    "aria-pressed",
    transformAspectLocked ? "true" : "false"
  );

  transformPanelUpdating = false;
}

function moveSelectedBoundsTo(nextX = null, nextY = null) {
  if (!selected || selectedItems.length !== 1) return;

  const bounds = elementCanvasBounds(selected);
  const t = getTranslation(selected);

  selected.dataset.tx = String(
    t.x + (nextX === null ? 0 : nextX - bounds.left)
  );
  selected.dataset.ty = String(
    t.y + (nextY === null ? 0 : nextY - bounds.top)
  );

  applyObjectTransform(selected);

  enforceDocumentGeometryConstraints(
    lockedCrossConstraintKeysForPath(
      selected
    )
  );
}

function setSelectedScale(nextScaleX, nextScaleY) {
  if (!selected || selectedItems.length !== 1) return;

  if (Number.isFinite(nextScaleX)) {
    selected.dataset.scaleX = String(nextScaleX);
  }

  if (Number.isFinite(nextScaleY)) {
    selected.dataset.scaleY = String(nextScaleY);
  }

  applyObjectTransform(selected);
}

function applyTransformField(field, rawValue) {
  if (
    transformPanelUpdating ||
    !selected ||
    selectedItems.length !== 1
  ) {
    return;
  }

  const value = Number(rawValue);
  if (!Number.isFinite(value)) return;

  const metrics = selectedTransformMetrics();
  if (!metrics) return;

  if (field === "x") {
    moveSelectedBoundsTo(value, null);
  } else if (field === "y") {
    moveSelectedBoundsTo(null, value);
  } else if (field === "rotation") {
    selected.dataset.rotation = String(value);
    applyObjectTransform(selected);
  } else if (field === "width" && value > 0) {
    const scale = getObjectScale(selected);
    const signX = Math.sign(scale.x || 1);
    const nextScaleX = signX * value / metrics.baseWidth;
    let nextScaleY = scale.y;

    if (transformAspectLocked && metrics.width > 1e-9) {
      nextScaleY = scale.y * (value / metrics.width);
    }

    setSelectedScale(nextScaleX, nextScaleY);
  } else if (field === "height" && value > 0) {
    const scale = getObjectScale(selected);
    const signY = Math.sign(scale.y || 1);
    const nextScaleY = signY * value / metrics.baseHeight;
    let nextScaleX = scale.x;

    if (transformAspectLocked && metrics.height > 1e-9) {
      nextScaleX = scale.x * (value / metrics.height);
    }

    setSelectedScale(nextScaleX, nextScaleY);
  } else if (field === "scaleX") {
    const scale = getObjectScale(selected);
    const nextScaleX = value / 100;
    let nextScaleY = scale.y;

    if (transformAspectLocked && Math.abs(scale.x) > 1e-9) {
      nextScaleY = scale.y * (nextScaleX / scale.x);
    }

    setSelectedScale(nextScaleX, nextScaleY);
  } else if (field === "scaleY") {
    const scale = getObjectScale(selected);
    const nextScaleY = value / 100;
    let nextScaleX = scale.x;

    if (transformAspectLocked && Math.abs(scale.y) > 1e-9) {
      nextScaleX = scale.x * (nextScaleY / scale.y);
    }

    setSelectedScale(nextScaleX, nextScaleY);
  }

  drawSelection();
  updateTransformPanel();
}

function bindTransformInput(input, field) {
  input.addEventListener("input", () => {
    applyTransformField(field, input.value);
  });

  input.addEventListener("change", () => {
    applyTransformField(field, input.value);
    updatePropertyControls();
    renderLayers();

    const type =
      field === "x" || field === "y"
        ? "move"
        : field === "rotation"
          ? "rotate"
          : "resize";

    recordHistory(historyTransformLabel(type, selected));
  });
}

bindTransformInput(transformX, "x");
bindTransformInput(transformY, "y");
bindTransformInput(transformWidth, "width");
bindTransformInput(transformHeight, "height");
bindTransformInput(transformRotation, "rotation");
bindTransformInput(transformScaleX, "scaleX");
bindTransformInput(transformScaleY, "scaleY");


document
  .querySelectorAll(
    "[data-transform-stepper]"
  )
  .forEach(button => {
    button.addEventListener(
      "pointerdown",
      event => {
        event.preventDefault();
      }
    );

    button.addEventListener(
      "click",
      () => {
        const input =
          document.getElementById(
            button.dataset.transformInput
          );

        if (!input || input.disabled) {
          return;
        }

        if (
          button.dataset.transformStepper ===
          "up"
        ) {
          input.stepUp();
        } else {
          input.stepDown();
        }

        input.dispatchEvent(
          new Event(
            "input",
            { bubbles: true }
          )
        );

        input.dispatchEvent(
          new Event(
            "change",
            { bubbles: true }
          )
        );

        input.focus();
      }
    );
  });



document
  .querySelectorAll(
    "[data-number-stepper]"
  )
  .forEach(button => {
    button.addEventListener(
      "pointerdown",
      event => {
        event.preventDefault();
      }
    );

    button.addEventListener(
      "click",
      () => {
        const input =
          document.getElementById(
            button.dataset.numberInput
          );

        if (!input || input.disabled) {
          return;
        }

        if (
          button.dataset.numberStepper ===
          "up"
        ) {
          input.stepUp();
        } else {
          input.stepDown();
        }

        input.dispatchEvent(
          new Event(
            "input",
            { bubbles: true }
          )
        );

        input.dispatchEvent(
          new Event(
            "change",
            { bubbles: true }
          )
        );

        input.focus();
      }
    );
  });


transformLockAspect.addEventListener("click", () => {
  transformAspectLocked = !transformAspectLocked;
  updateTransformPanel();
});

function updatePropertyControls() {
  updateTransformPanel();
  updateTextPropertiesPanel();
  syncRadialRepeatPanel();
  syncRepeatGridPanel();

  if (!selected) return;

  const appearanceSource =
    firstAppearanceEditableNode(
      selected
    );

  const selectedFill =
    appearanceSource?.getAttribute(
      "fill"
    );

  const selectedStroke =
    appearanceSource?.getAttribute(
      "stroke"
    );

  const selectedWidth =
    appearanceSource?.getAttribute(
      "stroke-width"
    );

  const selectedFillOpacity =
    appearanceSource?.getAttribute(
      "fill-opacity"
    );

  const selectedStrokeOpacity =
    appearanceSource?.getAttribute(
      "stroke-opacity"
    );

  const selectedStrokeCap =
    appearanceSource?.getAttribute(
      "stroke-linecap"
    );

  const selectedStrokeJoin =
    appearanceSource?.getAttribute(
      "stroke-linejoin"
    );

  const selectedMiterLimit =
    appearanceSource?.getAttribute(
      "stroke-miterlimit"
    );

  const selectedDash =
    appearanceSource?.getAttribute(
      "stroke-dasharray"
    );

  const selectedDashOffset =
    appearanceSource?.getAttribute(
      "stroke-dashoffset"
    );

  const selectedGradient =
    gradientDataForElement(
      appearanceSource
    );

  const selectedPattern =
    patternDataForElement(
      appearanceSource
    );

  if (selectedPattern) {
    syncPatternControlsFromElement(
      appearanceSource
    );
  } else if (selectedGradient) {
    syncGradientControlsFromElement(
      appearanceSource
    );
    fill.value = selectedGradient.startColor || fill.value;
    topFill.value = fill.value;
  } else {
    fillType.value = "solid";
    if (
      selectedFill &&
      selectedFill !== "none" &&
      !selectedFill.startsWith("url(")
    ) {
      fill.value = selectedFill;
      topFill.value = selectedFill;
    }
    updateGradientEditorVisuals();
  }

  if (selectedStroke) {
    stroke.value = selectedStroke;
    topStroke.value = selectedStroke;
  }

  if (selectedWidth) {
    strokeWidth.value = selectedWidth;
    topStrokeWidth.value = selectedWidth;
    strokeValue.textContent = `${selectedWidth} px`;
  }

  const fillOpacityPercent = Math.round(Number(selectedFillOpacity ?? 1) * 100);
  const strokeOpacityPercent = Math.round(Number(selectedStrokeOpacity ?? 1) * 100);

  fillOpacity.value = fillOpacityPercent;
  strokeOpacity.value = strokeOpacityPercent;
  fillOpacityNumber.value =
    String(fillOpacityPercent);
  strokeOpacityNumber.value =
    String(strokeOpacityPercent);
  strokeWidthNumber.value =
    strokeWidth.value;
  fillOpacityValue.textContent = `${fillOpacityPercent}%`;
  strokeOpacityValue.textContent = `${strokeOpacityPercent}%`;
  syncAppearanceNumericFields();

  strokeProfile.value =
    normalizeStrokeProfile(
      appearanceSource?.dataset
        .strokeProfile
    );

  document
    .querySelectorAll(
      "[data-stroke-profile]"
    )
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.strokeProfile ===
          strokeProfile.value
      );
    });

  strokeCap.value = selectedStrokeCap || "butt";
  strokeJoin.value = selectedStrokeJoin || "miter";
  strokeMiterLimit.value = selectedMiterLimit || 4;
  strokeDash.value = selectedDash && selectedDash !== "none" ? selectedDash : "";
  strokeDashOffset.value = selectedDashOffset || 0;
  updateAdvancedStrokeLabels();
}


function updateCanvasBackground() {
  canvasBackgroundColor = canvasBackground.value;
  syncColorTrigger("canvasBackground", canvasBackgroundColor);
  canvasIsTransparent = canvasTransparent.checked;

  svg.style.background = "transparent";

  if (canvasIsTransparent) {
    artboardWrap.classList.add("transparent-canvas");

    if (artboardSurface) {
      artboardSurface.setAttribute(
        "fill",
        "transparent"
      );
    }

    canvasBackground.disabled = true;
  } else {
    artboardWrap.classList.remove("transparent-canvas");

    if (artboardSurface) {
      artboardSurface.setAttribute(
        "fill",
        canvasBackgroundColor
      );
    }

    canvasBackground.disabled = false;
  }
}

canvasBackground.addEventListener("input", updateCanvasBackground);
canvasBackground.addEventListener("change", () => {
  recordHistory({ label: "Canvas Background Changed", detail: canvasBackground.value });
});
canvasTransparent.addEventListener("change", () => {
  updateCanvasBackground();
  recordHistory();
});

/* ---------------- DOCUMENT ---------------- */

function resizeCanvas(width, height) {
  width = Math.max(16, Math.min(10000, Number(width)));
  height = Math.max(16, Math.min(10000, Number(height)));

  canvasWidth = width;
  canvasHeight = height;

  updatePasteboardViewport(
    width,
    height
  );
  artboardWrap.style.aspectRatio =
    `${width} / ${height}`;

  canvasWidthInput.value = width;
  canvasHeightInput.value = height;
  canvasStatus.textContent = `${width} × ${height} px`;

  const match = [...preset.options].find(option => option.value === `${width}x${height}`);
  preset.value = match ? match.value : "custom";
  drawSelection();
  renderGuides();
}

document.querySelector("#resizeCanvasBtn").addEventListener("click", () => {
  resizeCanvas(canvasWidthInput.value, canvasHeightInput.value);
  recordHistory({ label: "Artboard Resized", detail: `${canvasWidth} × ${canvasHeight}` });
});

preset.addEventListener("change", () => {
  if (preset.value === "custom") return;
  const [width, height] = preset.value.split("x").map(Number);
  resizeCanvas(width, height);
  recordHistory();
});

document.querySelector("#swapSize").addEventListener("click", () => {
  resizeCanvas(canvasHeight, canvasWidth);
  recordHistory();
});

/* ---------------- ALIGN & DISTRIBUTE ---------------- */

function alignableSelection() {
  return selectedItems.filter(
    element =>
      isLayerInteractive(element) &&
      element.parentNode === art
  );
}

function moveElementBy(element, dx, dy) {
  const t = getTranslation(element);
  element.dataset.tx = String(t.x + dx);
  element.dataset.ty = String(t.y + dy);
  applyObjectTransform(element);

  enforceDocumentGeometryConstraints(
    lockedCrossConstraintKeysForPath(
      element
    )
  );
}

function selectionUnionBounds(items) {
  const bounds = items.map(elementCanvasBounds);

  return {
    left: Math.min(...bounds.map(b => b.left)),
    top: Math.min(...bounds.map(b => b.top)),
    right: Math.max(...bounds.map(b => b.right)),
    bottom: Math.max(...bounds.map(b => b.bottom))
  };
}

function alignSelectedObjects(mode) {
  const items = alignableSelection();
  if (items.length < 2) {
    toolStatus.textContent = "Select two or more objects to align";
    return;
  }

  const union = selectionUnionBounds(items);

  items.forEach(element => {
    const b = elementCanvasBounds(element);
    let dx = 0;
    let dy = 0;

    if (mode === "left") {
      dx = union.left - b.left;
    } else if (mode === "h-center") {
      dx =
        (union.left + union.right) / 2 -
        (b.left + b.right) / 2;
    } else if (mode === "right") {
      dx = union.right - b.right;
    } else if (mode === "top") {
      dy = union.top - b.top;
    } else if (mode === "v-center") {
      dy =
        (union.top + union.bottom) / 2 -
        (b.top + b.bottom) / 2;
    } else if (mode === "bottom") {
      dy = union.bottom - b.bottom;
    }

    moveElementBy(element, dx, dy);
  });

  drawSelection();
  renderLayers();
  recordHistory({
    label: "Objects Aligned",
    detail: `Alignment: ${mode.replace("-", " ")}`
  });
  toolStatus.textContent = "Objects aligned";
}

function distributeSelectedObjects(axis) {
  const items = alignableSelection();

  if (items.length < 3) {
    toolStatus.textContent =
      "Select three or more objects to distribute";
    return;
  }

  const entries = items.map(element => {
    const bounds = elementCanvasBounds(element);

    return {
      element,
      bounds,
      centerX: (bounds.left + bounds.right) / 2,
      centerY: (bounds.top + bounds.bottom) / 2
    };
  });

  if (axis === "horizontal") {
    entries.sort((a, b) => a.centerX - b.centerX);

    const first = entries[0].centerX;
    const last = entries[entries.length - 1].centerX;
    const step = (last - first) / (entries.length - 1);

    entries.forEach((entry, index) => {
      if (index === 0 || index === entries.length - 1) return;

      const target = first + step * index;
      moveElementBy(
        entry.element,
        target - entry.centerX,
        0
      );
    });
  } else {
    entries.sort((a, b) => a.centerY - b.centerY);

    const first = entries[0].centerY;
    const last = entries[entries.length - 1].centerY;
    const step = (last - first) / (entries.length - 1);

    entries.forEach((entry, index) => {
      if (index === 0 || index === entries.length - 1) return;

      const target = first + step * index;
      moveElementBy(
        entry.element,
        0,
        target - entry.centerY
      );
    });
  }

  drawSelection();
  renderLayers();
  recordHistory({
    label:
      axis === "horizontal"
        ? "Objects Distributed Horizontally"
        : "Objects Distributed Vertically",
    detail: "Spacing adjusted"
  });
  toolStatus.textContent =
    axis === "horizontal"
      ? "Objects distributed horizontally"
      : "Objects distributed vertically";
}

function updateAlignDistributeControls() {
  const section = document.querySelector("#alignDistributeSection");
  if (!section) return;

  const count = alignableSelection().length;
  section.classList.toggle("available", count >= 2);

  section
    .querySelectorAll('[data-command^="align-"]')
    .forEach(button => {
      button.disabled = count < 2;
    });

  section
    .querySelectorAll('[data-command^="distribute-"]')
    .forEach(button => {
      button.disabled = count < 3;
    });

  const hint = document.querySelector("#alignHint");
  if (!hint) return;

  if (count < 2) {
    hint.textContent = "Select two or more objects.";
  } else if (count < 3) {
    hint.textContent =
      "Alignment is available. Select 3+ objects to distribute.";
  } else {
    hint.textContent =
      "Align or evenly distribute the selected objects.";
  }
}

/* ---------------- GROUPING ---------------- */

function isOffsetPathEligible(element) {
  if (!element || !element.isConnected) return false;
  if (isGroup(element)) return false;
  if (element.tagName === "line") return false;

  if (element.tagName === "path") {
    return element.dataset.closed === "true" ||
      element.dataset.compoundShape === "true";
  }

  return (
    element.tagName === "rect" ||
    element.tagName === "ellipse" ||
    element.tagName === "polygon"
  );
}

function updateOffsetPathUI() {
  const value = Number(offsetPathAmount.value);

  if (!Number.isFinite(value)) {
    offsetPathDirection.textContent = "Enter an offset";
  } else if (value < 0) {
    offsetPathDirection.textContent = "Inward offset";
  } else if (value > 0) {
    offsetPathDirection.textContent = "Outward offset";
  } else {
    offsetPathDirection.textContent = "No offset";
  }

  document.querySelectorAll("[data-offset-preset]").forEach(button => {
    button.classList.toggle(
      "active",
      Number(button.dataset.offsetPreset) === value
    );
  });
}

function stepOffsetPath(delta) {
  const current = Number(offsetPathAmount.value);
  offsetPathAmount.value = String(
    (Number.isFinite(current) ? current : 0) + delta
  );
  offsetPathMessage.textContent = "";
  updateOffsetPathUI();
}

function openOffsetPathModal() {
  selectionQuickMenu.hidden = true;
  closeCanvasContextMenu();

  const eligible = selectedItems.filter(isOffsetPathEligible);

  offsetPathMessage.textContent = "";

  if (!eligible.length) {
    offsetPathMessage.textContent =
      "Select at least one closed shape or path first.";
  }

  offsetPathAmount.value = "10";
  offsetPathJoin.value = "miter";
  offsetPathModal.hidden = false;
  updateOffsetPathUI();

  requestAnimationFrame(() => {
    offsetPathAmount.focus();
    offsetPathAmount.select();
  });
}

function closeOffsetPathDialog() {
  offsetPathModal.hidden = true;
  offsetPathMessage.textContent = "";
  renderSelectionQuickMenu();
}

function offsetPaperItem(sourceItem, amount, join = "miter") {
  if (
    typeof paperjsOffset === "undefined" ||
    typeof paperjsOffset.offset !== "function"
  ) {
    return null;
  }

  const cleaned = normalizePaperBooleanGeometry(
    sourceItem.clone({ insert: false })
  );

  let result = null;

  try {
    result = paperjsOffset.offset(
      cleaned,
      amount,
      {
        join,
        insert: false
      }
    );
  } catch {
    result = null;
  }

  removePaperItem(cleaned);

  if (!result || !paperRegionIsUsable(result)) {
    removePaperItem(result);
    return null;
  }

  return canonicalizePaperBooleanResult(
    normalizePaperBooleanGeometry(result)
  );
}

function nameOffsetResult(element, sourceElement) {
  if (!element) return;

  const sourceName =
    sourceElement?.dataset.name ||
    "Object";

  element.dataset.name =
    `${sourceName} Offset`;
}

function offsetSelectedPaths(amount, join = "miter") {
  const distance = Number(amount);
  const joinStyle =
    ["miter", "round", "bevel"].includes(join)
      ? join
      : "miter";

  if (!Number.isFinite(distance) || Math.abs(distance) < 0.0001) {
    offsetPathMessage.textContent =
      "Enter a non-zero pixel value.";
    return false;
  }

  const eligible = selectedItems.filter(isOffsetPathEligible);

  if (!eligible.length) {
    offsetPathMessage.textContent =
      "Select at least one closed shape or path first.";
    return false;
  }

  if (!ensurePaperReady()) return false;

  if (
    typeof paperjsOffset === "undefined" ||
    typeof paperjsOffset.offset !== "function"
  ) {
    offsetPathMessage.textContent =
      "The path-offset library could not be loaded.";
    return false;
  }

  paper.project.clear();

  const created = [];

  eligible.forEach(sourceElement => {
    const paperSource = svgShapeToPaper(sourceElement);

    if (!paperSource) return;

    const offsetResult = offsetPaperItem(
      paperSource,
      distance,
      joinStyle
    );

    removePaperItem(paperSource);

    if (!offsetResult) return;

    const newElement = importPaperResultAsSvg(
      offsetResult,
      sourceElement
    );

    removePaperItem(offsetResult);

    if (!newElement) return;

    nameOffsetResult(
      newElement,
      sourceElement
    );

    /*
     * The offset Paper geometry already includes source translation/rotation
     * in canvas coordinates, so the imported path starts at a neutral
     * transform to avoid applying the original transform twice.
     */
    newElement.dataset.tx = "0";
    newElement.dataset.ty = "0";
    newElement.dataset.rotation = "0";
    applyObjectTransform(newElement);

    const sourceGradient =
      gradientDataForElement(sourceElement);

    if (sourceGradient) {
      /*
       * Give the offset copy its own gradient definition so later edits to
       * either object remain independent.
       */
      delete newElement.dataset.gradientId;
      applyGradientToElement(
        newElement,
        { ...sourceGradient }
      );
    }

    if (sourceElement.nextSibling) {
      art.insertBefore(
        newElement,
        sourceElement.nextSibling
      );
    } else {
      art.appendChild(newElement);
    }

    created.push(newElement);
  });

  paper.project.clear();

  if (!created.length) {
    offsetPathMessage.textContent =
      distance < 0
        ? "That inset is too large for the selected geometry."
        : "Could not create an offset for the selected geometry.";
    return false;
  }

  setSelection(
    created,
    created[created.length - 1]
  );

  renderLayers();
  drawSelection();
  recordHistory({
    label: "Offset Path Created",
    detail: `${joinStyle.charAt(0).toUpperCase() + joinStyle.slice(1)} joins`
  });
  closeOffsetPathDialog();

  return true;
}

function copyElementAttributes(source, target) {
  [...source.attributes].forEach(attribute => {
    if (
      attribute.name === "x" ||
      attribute.name === "y" ||
      attribute.name === "width" ||
      attribute.name === "height" ||
      attribute.name === "rx" ||
      attribute.name === "ry" ||
      attribute.name === "cx" ||
      attribute.name === "cy" ||
      attribute.name === "r" ||
      attribute.name === "x1" ||
      attribute.name === "y1" ||
      attribute.name === "x2" ||
      attribute.name === "y2" ||
      attribute.name === "points" ||
      attribute.name === "d"
    ) {
      return;
    }

    target.setAttribute(
      attribute.name,
      attribute.value
    );
  });
}

function rectanglePathAnchors(element) {
  const x = Number(element.getAttribute("x") || 0);
  const y = Number(element.getAttribute("y") || 0);
  const width = Number(element.getAttribute("width") || 0);
  const height = Number(element.getAttribute("height") || 0);

  return [
    { x, y },
    { x: x + width, y },
    { x: x + width, y: y + height },
    { x, y: y + height }
  ].map(point => ({
    x: point.x,
    y: point.y,
    inX: point.x,
    inY: point.y,
    outX: point.x,
    outY: point.y
  }));
}

function polygonPathAnchors(element) {
  return polygonVertices(element).map(point => ({
    x: point.x,
    y: point.y,
    inX: point.x,
    inY: point.y,
    outX: point.x,
    outY: point.y
  }));
}

function linePathAnchors(element) {
  return [
    {
      x: Number(element.getAttribute("x1") || 0),
      y: Number(element.getAttribute("y1") || 0)
    },
    {
      x: Number(element.getAttribute("x2") || 0),
      y: Number(element.getAttribute("y2") || 0)
    }
  ].map(point => ({
    x: point.x,
    y: point.y,
    inX: point.x,
    inY: point.y,
    outX: point.x,
    outY: point.y
  }));
}

function ellipsePathAnchors(element) {
  const cx = Number(element.getAttribute("cx") || 0);
  const cy = Number(element.getAttribute("cy") || 0);
  const rx = Number(element.getAttribute("rx") || 0);
  const ry = Number(element.getAttribute("ry") || 0);

  /*
   * Cubic Bézier approximation of an ellipse using four anchors.
   * kappa gives an extremely close approximation while producing ordinary
   * editable handles for the Pen/path editing model.
   */
  const kappa = 0.5522847498307936;
  const ox = rx * kappa;
  const oy = ry * kappa;

  return [
    {
      x: cx + rx,
      y: cy,
      inX: cx + rx,
      inY: cy - oy,
      outX: cx + rx,
      outY: cy + oy
    },
    {
      x: cx,
      y: cy + ry,
      inX: cx + ox,
      inY: cy + ry,
      outX: cx - ox,
      outY: cy + ry
    },
    {
      x: cx - rx,
      y: cy,
      inX: cx - rx,
      inY: cy + oy,
      outX: cx - rx,
      outY: cy - oy
    },
    {
      x: cx,
      y: cy - ry,
      inX: cx - ox,
      inY: cy - ry,
      outX: cx + ox,
      outY: cy - ry
    }
  ];
}

function convertElementToPath(element) {
  if (!element || !element.isConnected) return element;
  if (element.tagName === "path" || isGroup(element)) return element;

  let anchors = null;
  let closed = false;

  if (element.tagName === "rect") {
    anchors = rectanglePathAnchors(element);
    closed = true;
  } else if (element.tagName === "ellipse") {
    anchors = ellipsePathAnchors(element);
    closed = true;
  } else if (element.tagName === "polygon") {
    anchors = polygonPathAnchors(element);
    closed = true;
  } else if (element.tagName === "line") {
    anchors = linePathAnchors(element);
    closed = false;
  } else {
    return element;
  }

  if (!anchors || anchors.length < 2) return element;

  const path = svgEl("path");
  copyElementAttributes(element, path);

  path.dataset.object = "true";
  path.dataset.editorPath = "true";
  path.dataset.closed = closed ? "true" : "false";

  if (closed) {
    path.dataset.shape = "true";
  } else {
    delete path.dataset.shape;
    path.setAttribute("fill", "none");
  }

  /*
   * These describe the old primitive editing model and should not make the
   * converted path behave like a rectangle/polygon primitive afterwards.
   */
  delete path.dataset.roundedRect;
  delete path.dataset.roundedPolygon;
  delete path.dataset.polygonVertices;
  delete path.dataset.cornerRadii;
  delete path.dataset.cornerTl;
  delete path.dataset.cornerTr;
  delete path.dataset.cornerBr;
  delete path.dataset.cornerBl;

  path._anchors = anchors.map(anchor => ({ ...anchor }));
  path.dataset.pathCornerRadii =
    JSON.stringify(
      Array(
        path._anchors.length
      ).fill(0)
    );
  updatePathD(path);

  element.replaceWith(path);

  /*
   * Gradient definitions live in SVG <defs> and reference the object's
   * retained gradient id, so replacing the primitive does not break the fill.
   */
  applyObjectTransform(path);
  applyLayerState(path);

  return path;
}

closeOffsetPathModalButton.addEventListener(
  "click",
  closeOffsetPathDialog
);

cancelOffsetPathButton.addEventListener(
  "click",
  closeOffsetPathDialog
);

offsetPathDecreaseButton.addEventListener(
  "click",
  () => stepOffsetPath(-1)
);

offsetPathIncreaseButton.addEventListener(
  "click",
  () => stepOffsetPath(1)
);

offsetPathAmount.addEventListener(
  "input",
  () => {
    offsetPathMessage.textContent = "";
    updateOffsetPathUI();
  }
);

offsetPathJoin.addEventListener(
  "change",
  () => {
    offsetPathMessage.textContent = "";
  }
);

document.querySelectorAll("[data-offset-preset]").forEach(button => {
  button.addEventListener("click", () => {
    offsetPathAmount.value = button.dataset.offsetPreset;
    offsetPathMessage.textContent = "";
    updateOffsetPathUI();
    offsetPathAmount.focus();
  });
});

offsetPathAmount.addEventListener(
  "keydown",
  event => {
    if (event.key === "Enter") {
      event.preventDefault();
      offsetSelectedPaths(
        offsetPathAmount.value,
        offsetPathJoin.value
      );
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeOffsetPathDialog();
    }
  }
);

confirmOffsetPathButton.addEventListener(
  "click",
  () => {
    offsetSelectedPaths(
        offsetPathAmount.value,
        offsetPathJoin.value
      );
  }
);

function convertSelectedToPath() {
  if (
    selectedItems.length === 1 &&
    isRepeatGrid(
      selectedItems[0]
    )
  ) {
    expandRepeatGridToPaths(
      selectedItems[0]
    );

    return;
  }

  const candidates = selectedItems.filter(
    element =>
      element?.isConnected &&
      element.parentNode === art &&
      !isGroup(element)
  );

  if (!candidates.length) return;

  const converted = candidates.map(convertElementToPath);
  const changed = converted.some(
    (element, index) => element !== candidates[index]
  );

  if (!changed) return;

  const primaryIndex = candidates.indexOf(selected);
  const nextPrimary =
    primaryIndex >= 0
      ? converted[primaryIndex]
      : converted[converted.length - 1];

  setSelection(converted, nextPrimary);
  renderLayers();
  drawSelection();
  recordHistory({ label: "Converted to Path", detail: "Shape converted to editable path" });
}



function isRadialRepeat(
  element
) {
  return Boolean(
    element &&
    element.dataset.radialRepeat ===
      "true"
  );
}

function radialRepeatSettings(
  element
) {
  if (!isRadialRepeat(element)) return null;
  try {
    return JSON.parse(
      element.dataset.radialRepeatSettings ||
      "{}"
    );
  } catch {
    return null;
  }
}

function radialRepeatSourceData(
  element
) {
  if (!isRadialRepeat(element)) return null;
  try {
    return JSON.parse(
      element.dataset.radialRepeatSource ||
      "null"
    );
  } catch {
    return null;
  }
}

function normalizeRadialRepeatSettings(
  settings = {}
) {
  return {
    count: Math.max(2, Math.min(180, Math.round(Number(settings.count) || 8))),
    radius: Math.max(0, Math.min(5000, Number(settings.radius) || 0)),
    centerX: Number.isFinite(Number(settings.centerX)) ? Number(settings.centerX) : 0,
    centerY: Number.isFinite(Number(settings.centerY)) ? Number(settings.centerY) : 0,
    startAngle: Math.max(-360, Math.min(360, Number(settings.startAngle) || 0)),
    sweepAngle: Math.max(-360, Math.min(360, Number(settings.sweepAngle) || 360)),
    orientationMode:
      settings.orientationMode === "page-up"
        ? "page-up"
        : "center",
    rotationStep: Math.max(-360, Math.min(360, Number(settings.rotationStep) || 0)),
    scaleStep: Math.max(-90, Math.min(300, Number(settings.scaleStep) || 0)),
    ghost: settings.ghost !== false,
    committed: settings.committed === true,
    anchorCenterX:
      Number.isFinite(Number(settings.anchorCenterX))
        ? Number(settings.anchorCenterX)
        : null,
    anchorCenterY:
      Number.isFinite(Number(settings.anchorCenterY))
        ? Number(settings.anchorCenterY)
        : null,
    anchorTx:
      Number.isFinite(Number(settings.anchorTx))
        ? Number(settings.anchorTx)
        : null,
    anchorTy:
      Number.isFinite(Number(settings.anchorTy))
        ? Number(settings.anchorTy)
        : null,
    anchorRotation:
      Number.isFinite(Number(settings.anchorRotation))
        ? Number(settings.anchorRotation)
        : null,
    anchorScaleX:
      Number.isFinite(Number(settings.anchorScaleX))
        ? Number(settings.anchorScaleX)
        : null,
    anchorScaleY:
      Number.isFinite(Number(settings.anchorScaleY))
        ? Number(settings.anchorScaleY)
        : null
  };
}

function radialRepeatSourceElement(repeat) {
  const data = radialRepeatSourceData(repeat);
  if (!data) return null;
  return createElementFromProject(data, false);
}

function prepareRadialRepeatChild(child, index) {
  child.removeAttribute("data-object");
  child.dataset.groupChild = "true";
  child.dataset.radialRepeatChild = "true";
  child.dataset.radialRepeatIndex = String(index);
  delete child.dataset.strokeProfileId;
  child.querySelectorAll("[data-object]").forEach(node => {
    node.removeAttribute("data-object");
    node.dataset.groupChild = "true";
  });
}

function radialRepeatElementCanvasCenter(
  element
) {
  const box =
    editableLocalBounds(
      element
    );

  return canvasPointFromLocal(
    element,
    box.x + box.width / 2,
    box.y + box.height / 2
  );
}

function positionRadialRepeatCloneCenter(
  clone,
  targetX,
  targetY
) {
  /*
   * Apply the clone's current transform first, measure where its
   * transformed center actually landed, then compensate translation.
   * This avoids assumptions about serialized bounds, rotation or scale.
   */
  applyObjectTransform(
    clone
  );

  const actual =
    radialRepeatElementCanvasCenter(
      clone
    );

  const t =
    getTranslation(
      clone
    );

  clone.dataset.tx =
    String(
      t.x +
      targetX -
      actual.x
    );

  clone.dataset.ty =
    String(
      t.y +
      targetY -
      actual.y
    );

  applyObjectTransform(
    clone
  );
}

function renderRadialRepeat(repeat) {
  if (!isRadialRepeat(repeat)) return;

  const settings =
    normalizeRadialRepeatSettings(
      radialRepeatSettings(repeat) || {}
    );

  const source =
    radialRepeatSourceElement(repeat);

  if (!source) return;

  const sourceTranslation =
    getTranslation(source);

  const sourceScale =
    getObjectScale(source);

  const centerX =
    settings.centerX;

  const centerY =
    settings.centerY;

  const sourceBox =
    editableLocalBounds(source);

  const fallbackAnchorCenter =
    canvasPointFromLocal(
      source,
      sourceBox.x + sourceBox.width / 2,
      sourceBox.y + sourceBox.height / 2
    );

  const anchorCenterX =
    Number.isFinite(
      settings.anchorCenterX
    )
      ? settings.anchorCenterX
      : fallbackAnchorCenter.x;

  const anchorCenterY =
    Number.isFinite(
      settings.anchorCenterY
    )
      ? settings.anchorCenterY
      : fallbackAnchorCenter.y;

  /*
   * The placed reference vertex is the exact circle center.
   * Radius is the literal distance from that vertex to the original
   * object's fixed center.
   */
  const radius =
    Math.hypot(
      anchorCenterX - centerX,
      anchorCenterY - centerY
    );

  const anchorAngle =
    Math.atan2(
      anchorCenterY - centerY,
      anchorCenterX - centerX
    ) *
    180 /
    Math.PI;

  settings.radius =
    radius;
  settings.startAngle =
    anchorAngle;

  const anchorRotation =
    Number.isFinite(
      settings.anchorRotation
    )
      ? settings.anchorRotation
      : getRotation(source);

  const anchorScaleX =
    Number.isFinite(
      settings.anchorScaleX
    )
      ? settings.anchorScaleX
      : sourceScale.x;

  const anchorScaleY =
    Number.isFinite(
      settings.anchorScaleY
    )
      ? settings.anchorScaleY
      : sourceScale.y;

  const usesLoopSpacing =
    Math.abs(
      Math.abs(settings.sweepAngle) - 360
    ) < 0.0001;

  const divisor =
    usesLoopSpacing
      ? settings.count
      : Math.max(
          1,
          settings.count - 1
        );

  repeat.replaceChildren();

  for (
    let index = 0;
    index < settings.count;
    index += 1
  ) {
    const clone =
      radialRepeatSourceElement(repeat);

    if (!clone) continue;

    prepareRadialRepeatChild(
      clone,
      index
    );

    if (index === 0) {
      clone.dataset.rotation =
        String(anchorRotation);

      clone.dataset.scaleX =
        String(anchorScaleX);

      clone.dataset.scaleY =
        String(anchorScaleY);

      if (settings.ghost) {
        clone.setAttribute(
          "opacity",
          "1"
        );
      } else {
        clone.removeAttribute(
          "opacity"
        );
      }

      repeat.appendChild(
        clone
      );

      positionRadialRepeatCloneCenter(
        clone,
        anchorCenterX,
        anchorCenterY
      );

      continue;
    }

    const progress =
      index /
      divisor;

    const angle =
      anchorAngle +
      settings.sweepAngle *
        progress;

    const radians =
      angle *
      Math.PI /
      180;

    const targetCenterX =
      centerX +
      radius *
      Math.cos(
        radians
      );

    const targetCenterY =
      centerY +
      radius *
      Math.sin(
        radians
      );

    const cloneRotation =
      settings.orientationMode ===
        "page-up"
        ? (
            anchorRotation +
            settings.rotationStep
          )
        : (
            Math.atan2(
              centerY - targetCenterY,
              centerX - targetCenterX
            ) *
            180 /
            Math.PI +
            90 +
            settings.rotationStep
          );

    clone.dataset.rotation =
      String(
        cloneRotation
      );

    const progressionScale =
      Math.max(
        0.05,
        1 +
        (
          settings.scaleStep *
          index
        ) /
        100
      );

    clone.dataset.scaleX =
      String(
        anchorScaleX *
        progressionScale
      );

    clone.dataset.scaleY =
      String(
        anchorScaleY *
        progressionScale
      );

    if (settings.ghost) {
      clone.setAttribute(
        "opacity",
        "0.35"
      );
    } else {
      clone.removeAttribute(
        "opacity"
      );
    }

    repeat.appendChild(
      clone
    );

    positionRadialRepeatCloneCenter(
      clone,
      targetCenterX,
      targetCenterY
    );
  }

  repeat.dataset.radialRepeatSettings =
    JSON.stringify(
      settings
    );

  applyObjectTransform(
    repeat
  );
}

function createRadialRepeatFromSelected() {
  const items =
    topLevelSelectedItems();

  if (
    items.length !== 1 ||
    isRadialRepeat(items[0])
  ) {
    toolStatus.textContent =
      "Select one object, then choose Radial Repeat";
    return null;
  }

  const source =
    items[0];

  if (
    isRasterImageElement(source)
  ) {
    toolStatus.textContent =
      "Radial Repeat currently supports vector/text objects";
    return null;
  }

  const box =
    editableLocalBounds(source);

  const center =
    canvasPointFromLocal(
      source,
      box.x + box.width / 2,
      box.y + box.height / 2
    );

  const sourceTranslation =
    getTranslation(source);

  const sourceScale =
    getObjectScale(source);

  radialRepeatCenterPick = {
    source,
    sourceCenter: center,
    sourceTx:
      sourceTranslation.x,
    sourceTy:
      sourceTranslation.y,
    sourceRotation:
      getRotation(source),
    sourceScaleX:
      sourceScale.x,
    sourceScaleY:
      sourceScale.y
  };

  document
    .querySelectorAll(
      ".radial-repeat-tool"
    )
    .forEach(
      button =>
        button.classList.add(
          "active"
        )
    );

  toolStatus.textContent =
    "Radial Repeat: click a center point on the canvas";

  selectionQuickMenu.hidden =
    true;

  svg.style.cursor =
    "crosshair";

  return null;
}

function commitRadialRepeatCenter(
  point
) {
  const pending =
    radialRepeatCenterPick;

  if (
    !pending ||
    !pending.source?.isConnected
  ) {
    radialRepeatCenterPick =
      null;
    return null;
  }

  const source =
    pending.source;

  const sourceCenter =
    pending.sourceCenter;

  const dx =
    sourceCenter.x -
    point.x;

  const dy =
    sourceCenter.y -
    point.y;

  const radius =
    Math.max(
      1,
      Math.hypot(
        dx,
        dy
      )
    );

  const startAngle =
    Math.atan2(
      dy,
      dx
    ) *
    180 /
    Math.PI;

  const repeat =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  objectCounter += 1;

  repeat.dataset.object =
    "true";
  repeat.dataset.group =
    "true";
  repeat.dataset.radialRepeat =
    "true";
  repeat.dataset.name =
    `Radial Repeat ${objectCounter}`;
  repeat.dataset.tx =
    "0";
  repeat.dataset.ty =
    "0";
  repeat.dataset.rotation =
    "0";
  repeat.dataset.scaleX =
    "1";
  repeat.dataset.scaleY =
    "1";
  repeat.dataset.hidden =
    "false";
  repeat.dataset.locked =
    "false";

  repeat.dataset.radialRepeatSource =
    JSON.stringify(
      serializeElementForProject(
        source
      )
    );

  repeat.dataset.radialRepeatSettings =
    JSON.stringify(
      normalizeRadialRepeatSettings({
        count:
          radialRepeatCount.value,
        radius,
        centerX:
          point.x,
        centerY:
          point.y,
        startAngle,
        sweepAngle:
          radialRepeatSweepAngle.value,
        orientationMode:
          radialRepeatOrientation.value,
        rotationStep:
          radialRepeatRotation.value,
        scaleStep:
          radialRepeatScale.value,
        ghost: true,
        committed: false,
        anchorCenterX:
          sourceCenter.x,
        anchorCenterY:
          sourceCenter.y,
        anchorTx:
          pending.sourceTx,
        anchorTy:
          pending.sourceTy,
        anchorRotation:
          pending.sourceRotation,
        anchorScaleX:
          pending.sourceScaleX,
        anchorScaleY:
          pending.sourceScaleY
      })
    );

  art.insertBefore(
    repeat,
    source
  );

  source.remove();

  radialRepeatCenterPick =
    null;

  clearSnapGuides();

  radialRepeatPanelRequested =
    true;

  renderRadialRepeat(
    repeat
  );

  setSelection(
    [repeat],
    repeat
  );

  drawSelection();

  renderLayers();
  syncRadialRepeatPanel();

  toolStatus.textContent =
    "Radial Repeat: live preview active";

  recordHistory({
    label:
      "Radial Repeat Created",
    detail:
      `${radialRepeatCount.value} live copies`
  });

  return repeat;
}




function snapRadialRepeatCenterToShapeCenter(
  point,
  shapeCenter
) {
  if (!shapeCenter) {
    return {
      point,
      snapped: false
    };
  }

  const threshold =
    snapThreshold();

  const distance =
    Math.hypot(
      point.x - shapeCenter.x,
      point.y - shapeCenter.y
    );

  if (distance > threshold) {
    return {
      point,
      snapped: false
    };
  }

  currentSnapGuides = {
    x: shapeCenter.x,
    y: shapeCenter.y
  };

  pushSmartGuideIntersection(
    shapeCenter.x,
    shapeCenter.y
  );

  pushSmartGuideLabel(
    shapeCenter.x +
      10 /
        Math.max(
          zoom,
          0.05
        ),
    shapeCenter.y -
      12 /
        Math.max(
          zoom,
          0.05
        ),
    "Center",
    "alignment"
  );

  return {
    point: {
      x: shapeCenter.x,
      y: shapeCenter.y
    },
    snapped: true
  };
}

function snapRadialRepeatCenterPoint(
  point,
  shapeCenter,
  excludeElements = []
) {
  /*
   * Radial-center snapping order:
   * 1) existing app snapping (grid/guides/object/canvas)
   * 2) direct snap to the selected shape's center
   * 3) 45° angle snap relative to the selected shape's center
   */
  let snapped =
    snapPoint(
      point,
      excludeElements
    );

  const centerSnap =
    snapRadialRepeatCenterToShapeCenter(
      snapped,
      shapeCenter
    );

  if (centerSnap.snapped) {
    return centerSnap.point;
  }

  if (shapeCenter) {
    const angleSnap =
      smartAngleSnapPoint(
        snapped,
        shapeCenter,
        45,
        4
      );

    snapped = angleSnap.point;
  }

  return snapped;
}

function radialRepeatAnchorCenter(
  repeat
) {
  if (
    !repeat ||
    !isRadialRepeat(
      repeat
    )
  ) {
    return null;
  }

  const first =
    repeat.querySelector(
      "[data-radial-repeat-index='0']"
    );

  if (!first) {
    return null;
  }

  const box =
    editableLocalBounds(
      first
    );

  return canvasPointFromLocal(
    first,
    box.x + box.width / 2,
    box.y + box.height / 2
  );
}

function commitSelectedRadialRepeat() {
  const repeat = selectedRadialRepeat();
  if (!repeat) return false;

  const settings =
    normalizeRadialRepeatSettings(
      radialRepeatSettings(repeat) || {}
    );

  settings.ghost = false;
  settings.committed = true;

  repeat.dataset.radialRepeatSettings =
    JSON.stringify(settings);

  renderRadialRepeat(repeat);

  radialRepeatCenterDrag =
    null;

  radialRepeatCenterPick =
    null;

  radialRepeatPanelRequested =
    false;

  radialRepeatPanel.hidden =
    true;

  clearSnapGuides();

  document
    .querySelectorAll(".radial-repeat-tool")
    .forEach(button =>
      button.classList.remove("active")
    );

  drawSelection();
  renderLayers();

  toolStatus.textContent =
    "Radial Repeat committed";

  recordHistory({
    label: "Radial Repeat Committed",
    detail: `${settings.count} copies`
  });

  scheduleAutosave();
  return true;
}

function selectedRadialRepeat() {
  return selectedItems.length === 1 && isRadialRepeat(selectedItems[0])
    ? selectedItems[0]
    : null;
}

function isRadialRepeatEditingActive(
  repeat = selectedRadialRepeat()
) {
  return Boolean(
    radialRepeatCenterPick ||
    radialRepeatCenterDrag ||
    (
      repeat &&
      radialRepeatPanelRequested
    )
  );
}


function clampRadialRepeatPanelPosition(left, top) {
  const stageRect = stage.getBoundingClientRect();
  const panelRect = radialRepeatPanel.getBoundingClientRect();
  const padding = 8;
  return {
    left: Math.max(padding, Math.min(left, Math.max(padding, stageRect.width - panelRect.width - padding))),
    top: Math.max(padding, Math.min(top, Math.max(padding, stageRect.height - panelRect.height - padding)))
  };
}

function positionRadialRepeatPanel() {
  if (radialRepeatPanel.hidden) return;
  if (radialRepeatPanelManualPosition) {
    const clamped = clampRadialRepeatPanelPosition(radialRepeatPanelManualPosition.left, radialRepeatPanelManualPosition.top);
    radialRepeatPanelManualPosition = clamped;
    radialRepeatPanel.style.left = `${clamped.left}px`;
    radialRepeatPanel.style.top = `${clamped.top}px`;
    return;
  }
  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    radialRepeatPanel.getBoundingClientRect();

  radialRepeatPanel.style.left =
    `${Math.max(
      8,
      (
        stageRect.width -
        panelRect.width
      ) / 2
    )}px`;

  radialRepeatPanel.style.top =
    "12px";
}

function syncRadialRepeatPanel() {
  const repeat = selectedRadialRepeat();
  const editingActive =
    isRadialRepeatEditingActive(
      repeat
    );

  document
    .querySelectorAll(
      ".radial-repeat-tool"
    )
    .forEach(
      button =>
        button.classList.toggle(
          "active",
          editingActive
        )
    );

  if (
    editingActive
  ) {
    document
      .querySelectorAll(
        ".repeat-grid-tool"
      )
      .forEach(
        button =>
          button.classList.remove(
            "active"
          )
      );
  }

  const settingsForVisibility =
    repeat
      ? normalizeRadialRepeatSettings(
          radialRepeatSettings(repeat) || {}
        )
      : null;

  radialRepeatPanel.hidden =
    !repeat ||
    (
      settingsForVisibility?.committed === true &&
      !radialRepeatPanelRequested
    );

  if (!repeat) return;
  const settings = normalizeRadialRepeatSettings(radialRepeatSettings(repeat) || {});
  radialRepeatCount.value = settings.count;
  radialRepeatRadius.value = settings.radius;
  radialRepeatStartAngle.value = settings.startAngle;
  radialRepeatSweepAngle.value = settings.sweepAngle;
  radialRepeatOrientation.value = settings.orientationMode;
  radialRepeatRotation.value = settings.rotationStep;
  radialRepeatScale.value = settings.scaleStep;
  requestAnimationFrame(positionRadialRepeatPanel);
}

function beginRadialRepeatPanelDrag(event) {
  if (event.button !== 0) return;
  const rect = radialRepeatPanel.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  radialRepeatPanelDrag = {
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    stageLeft: stageRect.left,
    stageTop: stageRect.top
  };
  radialRepeatPanel.setPointerCapture(event.pointerId);
  event.preventDefault();
}

function updateRadialRepeatPanelDrag(event) {
  if (!radialRepeatPanelDrag || radialRepeatPanelDrag.pointerId !== event.pointerId) return;
  const next = clampRadialRepeatPanelPosition(
    event.clientX - radialRepeatPanelDrag.stageLeft - radialRepeatPanelDrag.offsetX,
    event.clientY - radialRepeatPanelDrag.stageTop - radialRepeatPanelDrag.offsetY
  );
  radialRepeatPanelManualPosition = next;
  radialRepeatPanel.style.left = `${next.left}px`;
  radialRepeatPanel.style.top = `${next.top}px`;
}

function endRadialRepeatPanelDrag(event) {
  if (!radialRepeatPanelDrag || radialRepeatPanelDrag.pointerId !== event.pointerId) return;
  if (radialRepeatPanel.hasPointerCapture(event.pointerId)) {
    radialRepeatPanel.releasePointerCapture(event.pointerId);
  }
  radialRepeatPanelDrag = null;
}

function currentRadialRepeatInlineSettings() {
  const repeat =
    selectedRadialRepeat();

  const existing =
    repeat
      ? normalizeRadialRepeatSettings(
          radialRepeatSettings(repeat) || {}
        )
      : normalizeRadialRepeatSettings();

  return normalizeRadialRepeatSettings({
    count: radialRepeatCount.value,
    radius: radialRepeatRadius.value,
    centerX: existing.centerX,
    centerY: existing.centerY,
    startAngle: radialRepeatStartAngle.value,
    sweepAngle: radialRepeatSweepAngle.value,
    orientationMode: radialRepeatOrientation.value,
    rotationStep: radialRepeatRotation.value,
    scaleStep: radialRepeatScale.value,
    ghost: existing.ghost,
    committed: existing.committed,
    anchorCenterX:
      existing.anchorCenterX,
    anchorCenterY:
      existing.anchorCenterY,
    anchorTx:
      existing.anchorTx,
    anchorTy:
      existing.anchorTy,
    anchorRotation:
      existing.anchorRotation,
    anchorScaleX:
      existing.anchorScaleX,
    anchorScaleY:
      existing.anchorScaleY
  });
}

function updateSelectedRadialRepeatLive(
  record = false
) {
  const repeat =
    selectedRadialRepeat();

  if (!repeat) return;

  const previous =
    normalizeRadialRepeatSettings(
      radialRepeatSettings(repeat) || {}
    );

  const settings =
    currentRadialRepeatInlineSettings();

  /*
   * The placed reference point is the true radial center.
   * If Radius is edited directly, move that center along the existing
   * anchor-to-center ray so the original shape remains fixed.
   */
  const requestedRadius =
    Math.max(
      0,
      Number(radialRepeatRadius.value) || 0
    );

  const currentDx =
    previous.anchorCenterX -
    previous.centerX;

  const currentDy =
    previous.anchorCenterY -
    previous.centerY;

  const currentDistance =
    Math.hypot(
      currentDx,
      currentDy
    );

  if (
    Number.isFinite(previous.anchorCenterX) &&
    Number.isFinite(previous.anchorCenterY) &&
    Math.abs(
      requestedRadius -
      currentDistance
    ) > 1e-9
  ) {
    const angle =
      currentDistance > 1e-9
        ? Math.atan2(
            currentDy,
            currentDx
          )
        : 0;

    settings.centerX =
      previous.anchorCenterX -
      requestedRadius *
      Math.cos(angle);

    settings.centerY =
      previous.anchorCenterY -
      requestedRadius *
      Math.sin(angle);

    settings.radius =
      requestedRadius;
  }

  repeat.dataset.radialRepeatSettings =
    JSON.stringify(settings);

  renderRadialRepeat(repeat);

  drawSelection();
  updateTransformPanel();
  renderLayers();
  renderSelectionQuickMenu();

  if (record) {
    recordHistory({
      label:
        "Radial Repeat Updated",
      detail:
        `${settings.count} live copies`
    });
  } else {
    scheduleAutosave();
  }
}

[
  radialRepeatCount,
  radialRepeatRadius,
  radialRepeatStartAngle,
  radialRepeatSweepAngle,
  radialRepeatOrientation,
  radialRepeatRotation,
  radialRepeatScale
].forEach(control => {
  control.addEventListener("input", () => updateSelectedRadialRepeatLive(false));
  control.addEventListener("change", () => updateSelectedRadialRepeatLive(true));
});

function expandRadialRepeatToPaths(repeat) {
  if (!isRadialRepeat(repeat) || repeat.parentNode !== art) return [];
  const revealed = [];
  const repeatTranslation = getTranslation(repeat);
  const repeatRotation = getRotation(repeat);
  const repeatScale = getObjectScale(repeat);

  [...repeat.children].forEach(child => {
    const childClone = child.cloneNode(true);
    if (child._anchors) {
      childClone._anchors = child._anchors.map(anchor => ({ ...anchor }));
    }
    childClone.dataset.object = "true";
    delete childClone.dataset.groupChild;
    delete childClone.dataset.radialRepeatChild;
    delete childClone.dataset.radialRepeatIndex;
    objectCounter += 1;
    childClone.dataset.name = `Radial ${objectCounter}`;

    const childT = getTranslation(childClone);
    const childScale = getObjectScale(childClone);
    childClone.dataset.tx = String(childT.x + repeatTranslation.x);
    childClone.dataset.ty = String(childT.y + repeatTranslation.y);
    childClone.dataset.rotation = String(getRotation(childClone) + repeatRotation);
    childClone.dataset.scaleX = String(childScale.x * repeatScale.x);
    childClone.dataset.scaleY = String(childScale.y * repeatScale.y);
    applyObjectTransform(childClone);
    art.insertBefore(childClone, repeat);
    revealed.push(childClone);
  });

  if (selectedItems.includes(repeat)) {
    const primary = revealed[0] || null;
    setSelection(revealed, primary);
  }
  repeat.remove();
  renderLayers();
  drawSelection();
  recordHistory({ label: "Radial Repeat Expanded", detail: `${revealed.length} independent objects` });
  return revealed;
}

doneRadialRepeatPanelButton.addEventListener(
  "click",
  () => {
    commitSelectedRadialRepeat();
  }
);

expandRadialRepeatPanelButton.addEventListener("click", () => {
  const repeat = selectedRadialRepeat();
  if (repeat) expandRadialRepeatToPaths(repeat);
});

closeRadialRepeatPanelButton.addEventListener("click", () => {
  radialRepeatCenterDrag =
    null;

  radialRepeatCenterPick =
    null;

  radialRepeatPanelRequested =
    false;

  radialRepeatPanel.hidden =
    true;

  clearSnapGuides();
  drawSelection();
  syncRadialRepeatPanel();

  toolStatus.textContent =
    "Radial Repeat editing hidden";
});

radialRepeatPanel.addEventListener("pointerdown", event => {
  if (event.target.closest("[data-radial-repeat-panel-drag='true']") && !event.target.closest("button")) {
    beginRadialRepeatPanelDrag(event);
  }
});
radialRepeatPanel.addEventListener("pointermove", updateRadialRepeatPanelDrag);
radialRepeatPanel.addEventListener("pointerup", endRadialRepeatPanelDrag);
radialRepeatPanel.addEventListener("pointercancel", endRadialRepeatPanelDrag);






function ensurePathConstraintId(
  path
) {
  if (
    !path ||
    path.tagName !== "path"
  ) {
    return "";
  }

  let id =
    path.dataset.constraintPathId ||
    "";

  const duplicate =
    id &&
    [
      ...art.querySelectorAll(
        'path[data-constraint-path-id]'
      )
    ].some(
      other =>
        other !== path &&
        other.dataset.constraintPathId ===
          id
    );

  if (
    !id ||
    duplicate
  ) {
    pathConstraintIdCounter +=
      1;

    id =
      `path-${Date.now().toString(36)}-${pathConstraintIdCounter}`;

    path.dataset.constraintPathId =
      id;
  }

  return id;
}

function pathForConstraintId(
  id
) {
  if (!id) return null;

  return [
    ...art.querySelectorAll(
      'path[data-constraint-path-id]'
    )
  ].find(
    path =>
      path.dataset.constraintPathId ===
        id
  ) || null;
}

function normalizeDocumentGeometryConstraints(
  constraints
) {
  if (!Array.isArray(constraints)) {
    return [];
  }

  return constraints
    .filter(
      constraint =>
        constraint &&
        ["cross-distance", "cross-distance-x", "cross-distance-y"].includes(
          constraint.type
        ) &&
        constraint.a?.pathId &&
        Number.isInteger(
          constraint.a.anchor
        ) &&
        constraint.b?.pathId &&
        Number.isInteger(
          constraint.b.anchor
        )
    )
    .map(
      constraint => ({
        ...constraint,
        value:
          Math.max(
            0.01,
            Number(
              constraint.value
            ) || 0.01
          )
      })
    );
}

function selectedSingleConstraintEndpoint() {
  const path =
    selectedConstraintPath();

  const indices =
    selectedConstraintVertexIndices();

  if (
    !path ||
    indices.length !== 1
  ) {
    return null;
  }

  const anchorIndex =
    indices[0];

  if (
    !path._anchors[
      anchorIndex
    ]
  ) {
    return null;
  }

  return {
    pathId:
      ensurePathConstraintId(
        path
      ),
    anchor:
      anchorIndex
  };
}

function constraintEndpointLabel(
  endpoint,
  prefix
) {
  if (!endpoint) {
    return `${prefix}: not set`;
  }

  const path =
    pathForConstraintId(
      endpoint.pathId
    );

  const name =
    path?.dataset.name ||
    "Path";

  return `${prefix}: ${name}, V${endpoint.anchor + 1}`;
}

function captureCrossConstraintEndpoint(
  side
) {
  const endpoint =
    selectedSingleConstraintEndpoint();

  if (!endpoint) {
    toolStatus.textContent =
      "Select exactly one vertex on one editable path";
    return;
  }

  if (side === "a") {
    crossConstraintEndpointA =
      endpoint;
  } else {
    crossConstraintEndpointB =
      endpoint;
  }

  if (
    crossConstraintEndpointA &&
    crossConstraintEndpointB
  ) {
    const aPath =
      pathForConstraintId(
        crossConstraintEndpointA.pathId
      );

    const bPath =
      pathForConstraintId(
        crossConstraintEndpointB.pathId
      );

    const a =
      aPath?._anchors?.[
        crossConstraintEndpointA.anchor
      ];

    const b =
      bPath?._anchors?.[
        crossConstraintEndpointB.anchor
      ];

    if (
      aPath &&
      bPath &&
      a &&
      b
    ) {
      const ca =
        canvasPointFromLocal(
          aPath,
          a.x,
          a.y
        );

      const cb =
        canvasPointFromLocal(
          bPath,
          b.x,
          b.y
        );

      crossConstraintDistanceInput.value =
        String(
          Number(
            Math.hypot(
              cb.x - ca.x,
              cb.y - ca.y
            ).toFixed(2)
          )
        );
    }
  }

  syncGeometryConstraintsPanel();
}



function constraintMakerHitEdge(clientX, clientY) {
  const p = pointerPosition({ clientX, clientY });
  const radius = 10 / Math.max(zoom, 0.3);
  let best = null;

  selectedItems
    .filter(
      path =>
        path?.tagName ===
          "path"
    )
    .forEach(path => {
    normalizePathForEditing(path);
    if (!Array.isArray(path._anchors) || path._anchors.length < 2) return;

    ensurePathConstraintId(path);

    const count = path._anchors.length;
    const closed = path.dataset.closed === "true";

    const segmentCount = closed ? count : count - 1;

    for (let i = 0; i < segmentCount; i += 1) {
      const j = (i + 1) % count;
      const aLocal = path._anchors[i];
      const bLocal = path._anchors[j];
      const a = canvasPointFromLocal(path, aLocal.x, aLocal.y);
      const b = canvasPointFromLocal(path, bLocal.x, bLocal.y);

      const vx = b.x - a.x;
      const vy = b.y - a.y;
      const len2 = vx * vx + vy * vy;
      if (len2 < 1e-9) continue;

      let t = ((p.x - a.x) * vx + (p.y - a.y) * vy) / len2;
      t = Math.max(0, Math.min(1, t));

      const q = {
        x: a.x + vx * t,
        y: a.y + vy * t
      };

      const d = Math.hypot(p.x - q.x, p.y - q.y);

      if (d <= radius && (!best || d < best.distance)) {
        best = {
          type: "edge",
          path,
          aIndex: i,
          bIndex: j,
          a,
          b,
          point: q,
          distance: d
        };
      }
    }
  });

  return best;
}

function constraintMakerHitGeometry(clientX, clientY) {
  const vertex = constraintMakerHitVertex(clientX, clientY);
  if (vertex) {
    return {
      type: "vertex",
      ...vertex
    };
  }

  return constraintMakerHitEdge(clientX, clientY);
}

function setConstraintMakerSelectionFromEdge(hit) {
  if (!hit || hit.type !== "edge") return false;

  crossConstraintEndpointA = {
    pathId: ensurePathConstraintId(hit.path),
    anchor: hit.aIndex
  };

  crossConstraintEndpointB = {
    pathId: ensurePathConstraintId(hit.path),
    anchor: hit.bIndex
  };

  constraintMakerSelection = {
    kind: "edge",
    edgePathId: crossConstraintEndpointA.pathId,
    aIndex: hit.aIndex,
    bIndex: hit.bIndex
  };

  constraintMakerActive = false;
  constraintMakerPlacement = null;
  constraintMakerPlacementMode = null;

  toolStatus.textContent =
    "Move the cursor to place a horizontal or vertical dimension";

  syncGeometryConstraintsPanel();
  drawSelection();
  return true;
}

function setConstraintMakerSelectionFromVertex(hit) {
  if (!hit || hit.type !== "vertex") return false;

  const endpoint = {
    pathId: ensurePathConstraintId(hit.path),
    anchor: hit.index
  };

  if (!crossConstraintEndpointA) {
    crossConstraintEndpointA = endpoint;
    crossConstraintEndpointB = null;
    constraintMakerStage = "b";
    constraintMakerSelection = {
      kind: "vertices"
    };

    toolStatus.textContent =
      "Distance: select the second vertex";

    syncGeometryConstraintsPanel();
    drawSelection();
    return true;
  }

  if (
    crossConstraintEndpointA.pathId === endpoint.pathId &&
    crossConstraintEndpointA.anchor === endpoint.anchor
  ) {
    return false;
  }

  crossConstraintEndpointB = endpoint;
  constraintMakerActive = false;
  constraintMakerStage = "a";
  constraintMakerPlacement = null;
  constraintMakerPlacementMode = null;
  constraintMakerSelection = {
    kind: "vertices"
  };

  toolStatus.textContent =
    "Move the cursor to place a horizontal or vertical dimension";

  syncGeometryConstraintsPanel();
  drawSelection();
  return true;
}

function constraintMakerSelectedCanvasPoints() {
  const a = documentConstraintEndpoint(crossConstraintEndpointA);
  const b = documentConstraintEndpoint(crossConstraintEndpointB);

  if (!a || !b) return null;

  return {
    a: a.point,
    b: b.point
  };
}

function updateConstraintMakerPlacementFromPointer(clientX, clientY) {
  const selected =
    constraintMakerSelectedCanvasPoints();

  if (!selected) {
    constraintMakerPlacement = null;
    constraintMakerPlacementMode = null;
    return;
  }

  const p =
    pointerPosition({
      clientX,
      clientY
    });

  const mid = {
    x:
      (
        selected.a.x +
        selected.b.x
      ) / 2,
    y:
      (
        selected.a.y +
        selected.b.y
      ) / 2
  };

  const edge = {
    x:
      selected.b.x -
      selected.a.x,
    y:
      selected.b.y -
      selected.a.y
  };

  const edgeLength =
    Math.max(
      1e-9,
      Math.hypot(
        edge.x,
        edge.y
      )
    );

  const tangent = {
    x:
      edge.x /
      edgeLength,
    y:
      edge.y /
      edgeLength
  };

  const normal = {
    x:
      -tangent.y,
    y:
      tangent.x
  };

  const cursor = {
    x:
      p.x -
      mid.x,
    y:
      p.y -
      mid.y
  };

  const tangentMotion =
    cursor.x *
      tangent.x +
    cursor.y *
      tangent.y;

  const normalMotion =
    cursor.x *
      normal.x +
    cursor.y *
      normal.y;

  const screenDx =
    p.x -
    mid.x;

  const screenDy =
    p.y -
    mid.y;

  /*
   * Pulling away roughly perpendicular to the selected edge chooses the
   * true distance / edge length dimension. The dimension line remains
   * parallel to the edge and follows the cursor to either side.
   */
  const edgeParallelCandidate =
    Math.abs(
      normalMotion
    ) >
    Math.max(
      12 /
        Math.max(
          zoom,
          0.3
        ),
      Math.abs(
        tangentMotion
      ) *
        1.35
    );

  if (
    edgeParallelCandidate
  ) {
    constraintMakerPlacementMode =
      "distance";

    const side =
      normalMotion < 0
        ? -1
        : 1;

    const offset =
      Math.max(
        22 /
          Math.max(
            zoom,
            0.3
          ),
        Math.abs(
          normalMotion
        )
      );

    const ox =
      normal.x *
      offset *
      side;

    const oy =
      normal.y *
      offset *
      side;

    constraintMakerPlacement = {
      mode:
        "distance",
      guide: {
        x1:
          selected.a.x +
          ox,
        y1:
          selected.a.y +
          oy,
        x2:
          selected.b.x +
          ox,
        y2:
          selected.b.y +
          oy
      }
    };

    return;
  }

  if (
    Math.abs(
      screenDy
    ) >=
    Math.abs(
      screenDx
    )
  ) {
    constraintMakerPlacementMode =
      "distance-x";

    const sign =
      screenDy < 0
        ? -1
        : 1;

    const offset =
      Math.max(
        22 /
          Math.max(
            zoom,
            0.3
          ),
        Math.abs(
          screenDy
        )
      );

    constraintMakerPlacement = {
      mode:
        "distance-x",
      guide: {
        x1:
          selected.a.x,
        y1:
          mid.y +
          sign *
            offset,
        x2:
          selected.b.x,
        y2:
          mid.y +
          sign *
            offset
      }
    };
  } else {
    constraintMakerPlacementMode =
      "distance-y";

    const sign =
      screenDx < 0
        ? -1
        : 1;

    const offset =
      Math.max(
        22 /
          Math.max(
            zoom,
            0.3
          ),
        Math.abs(
          screenDx
        )
      );

    constraintMakerPlacement = {
      mode:
        "distance-y",
      guide: {
        x1:
          mid.x +
          sign *
            offset,
        y1:
          selected.a.y,
        x2:
          mid.x +
          sign *
            offset,
        y2:
          selected.b.y
      }
    };
  }
}

function placeConstraintMakerDimension() {
  if (
    !crossConstraintEndpointA ||
    !crossConstraintEndpointB ||
    !constraintMakerPlacementMode
  ) {
    return false;
  }

  constraintMakerType =
    constraintMakerPlacementMode;

  const currentValue =
    constraintMakerEndpointValue();

  crossConstraintDistanceInput.value =
    String(
      Number(
        currentValue.toFixed(2)
      )
    );

  addCrossPathDistanceConstraint();

  constraintMakerPlacement = null;
  constraintMakerPlacementMode = null;
  constraintMakerSelection = null;
  constraintMakerAutoFirstEdge = null;
  constraintMakerStage = "a";

  toolStatus.textContent =
    "Dimension constraint placed";

  return true;
}

function drawConstraintMakerPlacementPreview() {
  if (
    constraintMakerAnglePlacement ||
    constraintMakerPendingPlacement?.mode ===
      "angle"
  ) {
    return;
  }

  if (
    !constraintMakerPlacement ||
    !crossConstraintEndpointA ||
    !crossConstraintEndpointB
  ) {
    return;
  }

  const selected = constraintMakerSelectedCanvasPoints();
  if (!selected) return;

  const guide = constraintMakerPlacement.guide;

  const extensionClass =
    "constraint-maker-placement-extension";

  if (
    constraintMakerPlacement.mode === "distance-x"
  ) {
    [
      [selected.a.x, selected.a.y, guide.x1, guide.y1],
      [selected.b.x, selected.b.y, guide.x2, guide.y2]
    ].forEach(values => {
      selectionOverlay.appendChild(
        svgEl("line", {
          x1: values[0],
          y1: values[1],
          x2: values[2],
          y2: values[3],
          class: extensionClass,
          "pointer-events": "none"
        })
      );
    });
  } else {
    [
      [selected.a.x, selected.a.y, guide.x1, guide.y1],
      [selected.b.x, selected.b.y, guide.x2, guide.y2]
    ].forEach(values => {
      selectionOverlay.appendChild(
        svgEl("line", {
          x1: values[0],
          y1: values[1],
          x2: values[2],
          y2: values[3],
          class: extensionClass,
          "pointer-events": "none"
        })
      );
    });
  }

  selectionOverlay.appendChild(
    svgEl("line", {
      x1: guide.x1,
      y1: guide.y1,
      x2: guide.x2,
      y2: guide.y2,
      class:
        constraintMakerPlacement.mode === "distance"
          ? "constraint-maker-placement-line constraint-maker-edge-distance-line"
          : "constraint-maker-placement-line",
      "pointer-events": "none"
    })
  );

  const label = svgEl("text", {
    x: (guide.x1 + guide.x2) / 2,
    y: (guide.y1 + guide.y2) / 2 -
      8 / Math.max(zoom, 0.3),
    class: "constraint-maker-placement-label",
    "text-anchor": "middle",
    "pointer-events": "none"
  });

  const value =
    constraintMakerPlacement.mode ===
      "distance-x"
      ? Math.abs(
          selected.b.x -
          selected.a.x
        )
      : constraintMakerPlacement.mode ===
          "distance-y"
        ? Math.abs(
            selected.b.y -
            selected.a.y
          )
        : Math.hypot(
            selected.b.x -
              selected.a.x,
            selected.b.y -
              selected.a.y
          );

  const prefix =
    constraintMakerPlacement.mode ===
      "distance-x"
      ? "ΔX"
      : constraintMakerPlacement.mode ===
          "distance-y"
        ? "ΔY"
        : "D";

  label.textContent =
    `${prefix} ${Number(value.toFixed(1))} px`;

  selectionOverlay.appendChild(label);
}


function edgeConstraintRefFromHit(hit) {
  if (!hit || hit.type !== "edge") return null;

  return {
    pathId: ensurePathConstraintId(hit.path),
    a: hit.aIndex,
    b: hit.bIndex
  };
}

function edgeConstraintRefKey(edge) {
  if (!edge) return "";
  const low = Math.min(edge.a, edge.b);
  const high = Math.max(edge.a, edge.b);
  return `${edge.pathId}:${low}-${high}`;
}

function constraintEdgeCanvasData(edge) {
  const path = pathForConstraintId(edge?.pathId);
  const a = path?._anchors?.[edge?.a];
  const b = path?._anchors?.[edge?.b];

  if (!path || !a || !b) return null;

  return {
    path,
    aIndex: edge.a,
    bIndex: edge.b,
    a: canvasPointFromLocal(path, a.x, a.y),
    b: canvasPointFromLocal(path, b.x, b.y)
  };
}

function adjacentConstraintEdgesData() {
  if (constraintMakerSelectedEdges.length !== 2) return null;

  const first = constraintEdgeCanvasData(constraintMakerSelectedEdges[0]);
  const second = constraintEdgeCanvasData(constraintMakerSelectedEdges[1]);

  if (!first || !second || first.path !== second.path) return null;

  const shared = [first.aIndex, first.bIndex].find(
    index => index === second.aIndex || index === second.bIndex
  );

  if (!Number.isInteger(shared)) return null;

  const firstOuter = first.aIndex === shared ? first.bIndex : first.aIndex;
  const secondOuter = second.aIndex === shared ? second.bIndex : second.aIndex;

  const path = first.path;
  const pivotAnchor = path._anchors[shared];
  const aAnchor = path._anchors[firstOuter];
  const cAnchor = path._anchors[secondOuter];

  if (!pivotAnchor || !aAnchor || !cAnchor) return null;

  return {
    path,
    pathId: ensurePathConstraintId(path),
    aIndex: firstOuter,
    pivotIndex: shared,
    cIndex: secondOuter,
    a: canvasPointFromLocal(path, aAnchor.x, aAnchor.y),
    pivot: canvasPointFromLocal(path, pivotAnchor.x, pivotAnchor.y),
    c: canvasPointFromLocal(path, cAnchor.x, cAnchor.y)
  };
}

function constraintAngleDegrees(data) {
  if (!data) return 0;

  const aAngle = Math.atan2(
    data.a.y - data.pivot.y,
    data.a.x - data.pivot.x
  );

  const cAngle = Math.atan2(
    data.c.y - data.pivot.y,
    data.c.x - data.pivot.x
  );

  let delta = cAngle - aAngle;

  while (delta <= -Math.PI) delta += Math.PI * 2;
  while (delta > Math.PI) delta -= Math.PI * 2;

  return Math.abs(delta * 180 / Math.PI);
}


function angleHoverEdgeIsValid(hit) {
  if (!hit || hit.type !== "edge") {
    return false;
  }

  if (
    constraintMakerSelectedEdges.length === 0
  ) {
    return true;
  }

  const first =
    constraintMakerSelectedEdges[0];

  const candidate =
    edgeConstraintRefFromHit(hit);

  if (
    !first ||
    !candidate ||
    first.pathId !== candidate.pathId
  ) {
    return false;
  }

  return [first.a, first.b].some(
    index =>
      index === candidate.a ||
      index === candidate.b
  );
}

function updateConstraintMakerAngleHover(
  clientX,
  clientY
) {
  const hit =
    constraintMakerHitEdge(
      clientX,
      clientY
    );

  constraintMakerAngleHoverEdge =
    angleHoverEdgeIsValid(hit)
      ? hit
      : null;
}

function selectConstraintMakerAngleEdge(hit) {
  const ref = edgeConstraintRefFromHit(hit);
  if (!ref) return false;

  constraintMakerAngleHoverEdge = null;

  const key = edgeConstraintRefKey(ref);
  const existing = constraintMakerSelectedEdges.findIndex(
    edge => edgeConstraintRefKey(edge) === key
  );

  if (existing >= 0) {
    constraintMakerSelectedEdges.splice(existing, 1);
    drawSelection();
    return true;
  }

  if (constraintMakerSelectedEdges.length >= 2) {
    constraintMakerSelectedEdges = [];
  }

  constraintMakerSelectedEdges.push(ref);

  if (constraintMakerSelectedEdges.length === 2) {
    const adjacent = adjacentConstraintEdgesData();

    if (!adjacent) {
      constraintMakerSelectedEdges = [ref];
      toolStatus.textContent =
        "Angle: choose an edge adjacent to the first edge";
      drawSelection();
      return true;
    }

    constraintMakerActive = false;
    constraintMakerAngleHoverEdge = null;
    constraintMakerAnglePlacement = {
      radius: 34 / Math.max(zoom, 0.3)
    };

    toolStatus.textContent =
      "Move the cursor to position the angle dimension";

    drawSelection();
    return true;
  }

  toolStatus.textContent =
    "Angle: choose the adjacent edge";

  drawSelection();
  return true;
}

function updateConstraintMakerAnglePlacement(clientX, clientY) {
  const data =
    adjacentConstraintEdgesData();

  if (!data) {
    constraintMakerAnglePlacement =
      null;
    return;
  }

  const p =
    pointerPosition({
      clientX,
      clientY
    });

  const distance =
    Math.hypot(
      p.x -
        data.pivot.x,
      p.y -
        data.pivot.y
    );

  /*
   * Keep the arc tied to the shared vertex and let the cursor control how
   * far the dimension sits from it. Clamp the maximum so the preview cannot
   * shoot far away if the pointer leaves the artwork.
   */
  const minimum =
    24 /
    Math.max(
      zoom,
      0.3
    );

  const maximum =
    180 /
    Math.max(
      zoom,
      0.3
    );

  constraintMakerAnglePlacement = {
    radius:
      Math.max(
        minimum,
        Math.min(
          maximum,
          distance
        )
      )
  };
}

function anglePlacementArcPoints(data, placement) {
  if (!data || !placement) return [];

  const start = Math.atan2(
    data.a.y - data.pivot.y,
    data.a.x - data.pivot.x
  );

  const end = Math.atan2(
    data.c.y - data.pivot.y,
    data.c.x - data.pivot.x
  );

  let delta = end - start;

  while (delta <= -Math.PI) delta += Math.PI * 2;
  while (delta > Math.PI) delta -= Math.PI * 2;

  const points = [];
  const steps = 20;

  for (let i = 0; i <= steps; i += 1) {
    const angle = start + delta * (i / steps);
    points.push({
      x: data.pivot.x + Math.cos(angle) * placement.radius,
      y: data.pivot.y + Math.sin(angle) * placement.radius
    });
  }

  return points;
}

function drawConstraintMakerAnglePreview() {
  if (
    constraintMakerAngleHoverEdge
  ) {
    selectionOverlay.appendChild(
      svgEl(
        "line",
        {
          x1: constraintMakerAngleHoverEdge.a.x,
          y1: constraintMakerAngleHoverEdge.a.y,
          x2: constraintMakerAngleHoverEdge.b.x,
          y2: constraintMakerAngleHoverEdge.b.y,
          class: "constraint-maker-angle-hover-edge",
          "pointer-events": "none"
        }
      )
    );
  }
  (
    constraintMakerAnglePlacement
      ? constraintMakerSelectedEdges
      : []
  ).forEach(edge => {
    const edgeData = constraintEdgeCanvasData(edge);
    if (!edgeData) return;

    selectionOverlay.appendChild(
      svgEl("line", {
        x1: edgeData.a.x,
        y1: edgeData.a.y,
        x2: edgeData.b.x,
        y2: edgeData.b.y,
        class: "constraint-maker-angle-selected-edge",
        "pointer-events": "none"
      })
    );
  });

  const data = adjacentConstraintEdgesData();

  if (!data || !constraintMakerAnglePlacement) return;

  const points = anglePlacementArcPoints(
    data,
    constraintMakerAnglePlacement
  );

  if (points.length < 2) return;

  const firstArcPoint =
    points[0];

  const lastArcPoint =
    points[
      points.length - 1
    ];

  [
    firstArcPoint,
    lastArcPoint
  ].forEach(
    point => {
      selectionOverlay.appendChild(
        svgEl(
          "line",
          {
            x1:
              data.pivot.x,
            y1:
              data.pivot.y,
            x2:
              point.x,
            y2:
              point.y,
            class:
              "constraint-maker-angle-extension",
            "pointer-events":
              "none"
          }
        )
      );
    }
  );

  selectionOverlay.appendChild(
    svgEl("path", {
      d: points.map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
      ).join(" "),
      class: "constraint-maker-angle-arc",
      fill: "none",
      "pointer-events": "none"
    })
  );

  const mid = points[Math.floor(points.length / 2)];

  const label = svgEl("text", {
    x: mid.x,
    y: mid.y - 8 / Math.max(zoom, 0.3),
    class: "constraint-maker-placement-label",
    "text-anchor": "middle",
    "pointer-events": "none"
  });

  label.textContent =
    `${Number(constraintAngleDegrees(data).toFixed(1))}°`;

  selectionOverlay.appendChild(label);
}

function beginAngleConstraintValueEntry() {
  const data = adjacentConstraintEdgesData();

  if (!data || !constraintMakerAnglePlacement) return false;

  constraintMakerPendingPlacement = {
    mode: "angle",
    angle: {
      pathId: data.pathId,
      a: data.aIndex,
      pivot: data.pivotIndex,
      c: data.cIndex
    }
  };

  constraintValuePopupInput.value =
    String(Number(constraintAngleDegrees(data).toFixed(2)));

  constraintValuePopup.querySelector("span").textContent = "°";
  constraintValuePopup.hidden = false;

  const points = anglePlacementArcPoints(
    data,
    constraintMakerAnglePlacement
  );

  const mid = points[Math.floor(points.length / 2)] || data.pivot;
  const svgPoint = svg.createSVGPoint();
  svgPoint.x = mid.x;
  svgPoint.y = mid.y;

  const screen = svgPoint.matrixTransform(svg.getScreenCTM());
  const stageRect = stage.getBoundingClientRect();

  constraintValuePopup.style.left =
    `${screen.x - stageRect.left + 10}px`;

  constraintValuePopup.style.top =
    `${screen.y - stageRect.top - 18}px`;

  toolStatus.textContent =
    "Enter angle and press Return";

  updateConstraintMakerUI();
  drawSelection();

  requestAnimationFrame(() => {
    constraintValuePopupInput.focus();
    constraintValuePopupInput.select();
  });

  return true;
}

function commitAngleConstraintValueEntry() {
  const pending = constraintMakerPendingPlacement;
  if (pending?.mode !== "angle") return false;

  const value = Math.max(
    0.1,
    Math.min(
      179.9,
      Number(constraintValuePopupInput.value) || 90
    )
  );

  const path = pathForConstraintId(pending.angle.pathId);

  if (
    !path ||
    !path._anchors?.[pending.angle.a] ||
    !path._anchors?.[pending.angle.pivot] ||
    !path._anchors?.[pending.angle.c]
  ) {
    return false;
  }

  const a = path._anchors[pending.angle.a];
  const pivot = path._anchors[pending.angle.pivot];
  const c = path._anchors[pending.angle.c];

  const signed = signedConstraintAngle(a, pivot, c);

  const constraints = pathGeometryConstraints(path);
  geometryConstraintCounter += 1;

  constraints.push({
    id: `angle-${Date.now()}-${geometryConstraintCounter}`,
    type: "angle",
    a: pending.angle.a,
    pivot: pending.angle.pivot,
    c: pending.angle.c,
    value,
    sign: signed < 0 ? -1 : 1
  });

  savePathGeometryConstraints(path, constraints);

  enforcePathGeometryConstraints(
    path,
    new Set([
      pending.angle.a,
      pending.angle.pivot
    ])
  );

  updatePathD(path);

  syncGeometryConstraintsPanel();

  recordHistory({
    label: "Angle Constraint Added",
    detail: `${value}°`
  });

  scheduleAutosave();

  toolStatus.textContent =
    "Angle constraint placed";

  clearConstraintInteractionPreview();
  rearmPersistentConstraintTool();

  return true;
}

function constraintMakerHitVertex(clientX, clientY) {
  const p = pointerPosition({ clientX, clientY });
  const radius = 11 / Math.max(zoom, 0.3);
  let best = null;

  selectedItems
    .filter(
      path =>
        path?.tagName ===
          "path"
    )
    .forEach(path => {
    normalizePathForEditing(path);
    if (!Array.isArray(path._anchors)) return;

    ensurePathConstraintId(path);

    path._anchors.forEach((anchor, index) => {
      const q = canvasPointFromLocal(path, anchor.x, anchor.y);
      const d = Math.hypot(q.x - p.x, q.y - p.y);

      if (d <= radius && (!best || d < best.distance)) {
        best = { path, index, point: q, distance: d };
      }
    });
  });

  return best;
}

function constraintMakerEndpointValue() {
  const a = documentConstraintEndpoint(crossConstraintEndpointA);
  const b = documentConstraintEndpoint(crossConstraintEndpointB);
  if (!a || !b) return 0;

  if (constraintMakerType === "distance-x") {
    return b.point.x - a.point.x;
  }

  if (constraintMakerType === "distance-y") {
    return b.point.y - a.point.y;
  }

  return Math.hypot(
    b.point.x - a.point.x,
    b.point.y - a.point.y
  );
}

function updateConstraintMakerUI() {
  constraintMakerTypeButtons.forEach(
    button => {
      button.classList.toggle(
        "active",
        button.dataset
          .constraintMakerType ===
          "auto"
      );
    }
  );

  const nativeVertexCount =
    selectedConstraintVertexRefs()
      .length;

  constraintMakerStatus.textContent =
    constraintMakerPendingPlacement
      ? (
          constraintMakerPendingPlacement
            ?.mode ===
            "angle"
            ? "Enter angle"
            : "Enter value"
        )
      : constraintMakerAnglePlacement
        ? "Place angle"
        : constraintMakerAngleHoverEdge
          ? "Angle"
          : constraintMakerPlacement
            ? (
                constraintMakerPlacementMode ===
                  "distance-x"
                  ? "Place ΔX"
                  : constraintMakerPlacementMode ===
                      "distance-y"
                    ? "Place ΔY"
                    : "Place distance"
              )
            : constraintMakerAutoFirstEdge
              ? "Distance or adjacent edge"
              : nativeVertexCount === 2
                ? "2 vertices selected"
                : constraintMakerActive
                  ? "Pick geometry"
                  : "Ready";

  startConstraintMakerButton.classList
    .toggle(
      "active",
      constraintToolPersistentActive
    );

  startConstraintMakerButton.textContent =
    constraintToolPersistentActive
      ? "Constraint Active"
      : "Activate Constraint";
}


function hideConstraintValuePopup() {
  constraintValuePopup.hidden = true;
  constraintValuePopup.style.left = "";
  constraintValuePopup.style.top = "";
}

function cancelConstraintMaking() {
  constraintToolPersistentActive = false;
  constraintMakerActive = false;
  constraintMakerHover = null;
  constraintMakerPendingPlacement = null;
  constraintMakerPlacement = null;
  constraintMakerPlacementMode = null;
  constraintMakerSelection = null;
  constraintMakerSelectedEdges = [];
  constraintMakerAnglePlacement = null;
  constraintMakerAngleHoverEdge = null;
  crossConstraintEndpointA = null;
  crossConstraintEndpointB = null;
  constraintMakerStage = "a";

  hideConstraintValuePopup();
  updateConstraintMakerUI();
  drawSelection();

  svg.style.cursor =
    activeTool === "select" ||
    activeTool === "vertex"
      ? "default"
      : "crosshair";

  toolStatus.textContent =
    "Constraint cancelled";
}

function constraintPlacementCurrentValue() {
  const selected =
    constraintMakerSelectedCanvasPoints();

  if (!selected) return 0;

  if (
    constraintMakerPlacementMode ===
      "distance-x"
  ) {
    return (
      selected.b.x -
      selected.a.x
    );
  }

  if (
    constraintMakerPlacementMode ===
      "distance-y"
  ) {
    return (
      selected.b.y -
      selected.a.y
    );
  }

  return Math.hypot(
    selected.b.x -
      selected.a.x,
    selected.b.y -
      selected.a.y
  );
}

function positionConstraintValuePopup() {
  if (
    !constraintMakerPlacement ||
    constraintValuePopup.hidden
  ) {
    return;
  }

  const guide =
    constraintMakerPlacement.guide;

  const point =
    svg.createSVGPoint();

  point.x =
    (
      guide.x1 +
      guide.x2
    ) / 2;

  point.y =
    (
      guide.y1 +
      guide.y2
    ) / 2;

  const screen =
    point.matrixTransform(
      svg.getScreenCTM()
    );

  const stageRect =
    stage.getBoundingClientRect();

  constraintValuePopup.style.left =
    `${screen.x - stageRect.left + 10}px`;

  constraintValuePopup.style.top =
    `${screen.y - stageRect.top - 18}px`;
}

function beginConstraintValueEntry() {
  if (
    !constraintMakerPlacement ||
    !constraintMakerPlacementMode ||
    !crossConstraintEndpointA ||
    !crossConstraintEndpointB
  ) {
    return false;
  }

  constraintMakerPendingPlacement = {
    mode:
      constraintMakerPlacementMode,
    placement:
      JSON.parse(
        JSON.stringify(
          constraintMakerPlacement
        )
      )
  };

  /*
   * Freeze the chosen direction and line position.
   */
  constraintMakerPlacement =
    constraintMakerPendingPlacement
      .placement;

  constraintMakerPlacementMode =
    constraintMakerPendingPlacement
      .mode;

  constraintValuePopupInput.value =
    String(
      Number(
        constraintPlacementCurrentValue()
          .toFixed(
            2
          )
      )
    );

  constraintValuePopup.hidden =
    false;

  positionConstraintValuePopup();

  toolStatus.textContent =
    "Enter constraint value and press Return";

  updateConstraintMakerUI();
  drawSelection();

  requestAnimationFrame(
    () => {
      constraintValuePopupInput.focus();
      constraintValuePopupInput.select();
    }
  );

  return true;
}

function commitConstraintValueEntry() {
  if (
    !constraintMakerPendingPlacement ||
    !crossConstraintEndpointA ||
    !crossConstraintEndpointB
  ) {
    return false;
  }

  const value =
    Number(
      constraintValuePopupInput.value
    );

  if (!Number.isFinite(value)) {
    constraintValuePopupInput.focus();
    constraintValuePopupInput.select();
    return false;
  }

  constraintMakerType =
    constraintMakerPendingPlacement
      .mode;

  crossConstraintDistanceInput.value =
    String(
      value
    );

  hideConstraintValuePopup();

  addCrossPathDistanceConstraint();

  toolStatus.textContent =
    "Dimension constraint placed";

  clearConstraintInteractionPreview();
  rearmPersistentConstraintTool();

  return true;
}

function constraintMakerSelectionFromCurrentVertexSelection() {
  const refs =
    selectedConstraintVertexRefs();

  if (
    refs.length !== 2
  ) {
    return false;
  }

  const first =
    documentConstraintEndpoint(
      refs[0]
    );

  const second =
    documentConstraintEndpoint(
      refs[1]
    );

  if (
    !first ||
    !second
  ) {
    return false;
  }

  crossConstraintEndpointA = {
    pathId:
      refs[0].pathId,
    anchor:
      refs[0].anchor
  };

  crossConstraintEndpointB = {
    pathId:
      refs[1].pathId,
    anchor:
      refs[1].anchor
  };

  constraintMakerSelection = {
    kind:
      refs[0].pathId ===
        refs[1].pathId
        ? "vertices"
        : "cross-path-vertices"
  };

  constraintMakerActive =
    false;

  constraintMakerStage =
    "a";

  constraintMakerPlacement =
    null;

  constraintMakerPlacementMode =
    null;

  toolStatus.textContent =
    "Move the cursor to place the dimension";

  updateConstraintMakerUI();
  syncGeometryConstraintsPanel();
  drawSelection();

  return true;
}


function resetConstraintMakerAutoEdgeState() {
  constraintMakerAutoFirstEdge =
    null;

  constraintMakerSelectedEdges =
    [];

  constraintMakerAngleHoverEdge =
    null;

  constraintMakerAnglePlacement =
    null;
}

function setConstraintMakerAutoFirstEdge(
  hit
) {
  const ref =
    edgeConstraintRefFromHit(
      hit
    );

  if (!ref) return false;

  constraintMakerAutoFirstEdge =
    ref;

  constraintMakerSelectedEdges = [
    ref
  ];

  /*
   * Also prepare the same edge endpoints for true/X/Y distance placement.
   * We do not enter placement immediately; pointer motion decides whether
   * the next gesture is distance or a second adjacent edge for angle.
   */
  const path =
    pathForConstraintId(
      ref.pathId
    );

  if (!path) return false;

  crossConstraintEndpointA = {
    pathId:
      ref.pathId,
    anchor:
      ref.a
  };

  crossConstraintEndpointB = {
    pathId:
      ref.pathId,
    anchor:
      ref.b
  };

  constraintMakerPlacement =
    null;

  constraintMakerPlacementMode =
    null;

  toolStatus.textContent =
    "Move away for distance, or choose an adjacent edge for angle";

  drawSelection();

  return true;
}

function autoConstraintAdjacentEdgeHit(
  clientX,
  clientY
) {
  if (!constraintMakerAutoFirstEdge) {
    return null;
  }

  const hit =
    constraintMakerHitEdge(
      clientX,
      clientY
    );

  if (!hit) return null;

  const candidate =
    edgeConstraintRefFromHit(
      hit
    );

  if (!candidate) return null;

  const first =
    constraintMakerAutoFirstEdge;

  if (
    candidate.pathId !==
      first.pathId ||
    edgeConstraintRefKey(
      candidate
    ) ===
      edgeConstraintRefKey(
        first
      )
  ) {
    return null;
  }

  const shared =
    [
      first.a,
      first.b
    ].some(
      index =>
        index ===
          candidate.a ||
        index ===
          candidate.b
    );

  return shared
    ? hit
    : null;
}

function drawConstraintMakerAutoFirstEdge() {
  if (!constraintMakerAutoFirstEdge) {
    return;
  }

  const data =
    constraintEdgeCanvasData(
      constraintMakerAutoFirstEdge
    );

  if (!data) return;

  selectionOverlay.appendChild(
    svgEl(
      "line",
      {
        x1:
          data.a.x,
        y1:
          data.a.y,
        x2:
          data.b.x,
        y2:
          data.b.y,
        class:
          "constraint-maker-auto-selected-edge",
        "pointer-events":
          "none"
      }
    )
  );
}


function clearConstraintInteractionPreview() {
  constraintMakerHover = null;
  constraintMakerPendingPlacement = null;
  constraintMakerPlacement = null;
  constraintMakerPlacementMode = null;
  constraintMakerSelection = null;
  constraintMakerSelectedEdges = [];
  constraintMakerAnglePlacement = null;
  constraintMakerAngleHoverEdge = null;
  constraintMakerAutoFirstEdge = null;
  crossConstraintEndpointA = null;
  crossConstraintEndpointB = null;
  constraintMakerStage = "a";

  hideConstraintValuePopup();

  const unit =
    constraintValuePopup?.querySelector(
      "span"
    );

  if (unit) {
    unit.textContent = "px";
  }
}

function rearmPersistentConstraintTool() {
  clearConstraintInteractionPreview();

  if (
    !constraintToolPersistentActive ||
    !geometryConstraintsPanelRequested
  ) {
    constraintMakerActive = false;
    updateConstraintMakerUI();
    drawSelection();
    return;
  }

  constraintMakerType = "auto";

  /*
   * Re-use exactly two currently selected vertices immediately.
   * Otherwise return to geometry picking.
   */
  if (
    constraintMakerSelectionFromCurrentVertexSelection()
  ) {
    constraintMakerActive = false;
    updateConstraintMakerUI();
    drawSelection();
    return;
  }

  constraintMakerActive = true;
  constraintMakerStage = "a";

  toolStatus.textContent =
    "Constraint: select two vertices or click an edge";

  updateConstraintMakerUI();
  drawSelection();
}

function beginConstraintMaker() {
  constraintToolPersistentActive = true;
  constraintMakerType = "auto";
  rearmPersistentConstraintTool();
}

function stopConstraintMaker() {
  constraintMakerActive = false;
  constraintMakerHover = null;
  updateConstraintMakerUI();
  drawSelection();
}

function captureConstraintMakerVertex(hit) {
  if (!hit) return;

  const endpoint = {
    pathId: ensurePathConstraintId(hit.path),
    anchor: hit.index
  };

  if (constraintMakerStage === "a") {
    crossConstraintEndpointA = endpoint;
    crossConstraintEndpointB = null;
    constraintMakerStage = "b";
    toolStatus.textContent = "Constraint Maker: click vertex B";
  } else {
    if (
      crossConstraintEndpointA &&
      crossConstraintEndpointA.pathId === endpoint.pathId &&
      crossConstraintEndpointA.anchor === endpoint.anchor
    ) {
      return;
    }

    crossConstraintEndpointB = endpoint;
    constraintMakerActive = false;
    constraintMakerStage = "a";
    crossConstraintDistanceInput.value =
      String(Number(constraintMakerEndpointValue().toFixed(2)));
  }

  syncGeometryConstraintsPanel();
  drawSelection();
}

function enforceCrossPathAxisConstraint(constraint, locked, axis) {
  const a = documentConstraintEndpoint(constraint.a);
  const b = documentConstraintEndpoint(constraint.b);
  if (!a || !b) return;

  const target = Number(constraint.value) || 0;
  const aLocked = locked.has(a.key);
  const bLocked = locked.has(b.key);

  if (axis === "x") {
    if (bLocked && !aLocked) {
      moveDocumentConstraintEndpointToCanvas(
        constraint.a,
        { x: b.point.x - target, y: a.point.y }
      );
    } else {
      moveDocumentConstraintEndpointToCanvas(
        constraint.b,
        { x: a.point.x + target, y: b.point.y }
      );
    }
  } else {
    if (bLocked && !aLocked) {
      moveDocumentConstraintEndpointToCanvas(
        constraint.a,
        { x: a.point.x, y: b.point.y - target }
      );
    } else {
      moveDocumentConstraintEndpointToCanvas(
        constraint.b,
        { x: b.point.x, y: a.point.y + target }
      );
    }
  }
}

function drawConstraintMakerPreview() {
  if (!geometryConstraintsPanelRequested) return;

  [crossConstraintEndpointA, crossConstraintEndpointB].forEach((endpoint, i) => {
    const r = documentConstraintEndpoint(endpoint);
    if (!r) return;

    selectionOverlay.appendChild(svgEl("circle", {
      cx: r.point.x,
      cy: r.point.y,
      r: 6 / Math.max(zoom, 0.3),
      class: "constraint-maker-picked-point",
      "pointer-events": "none"
    }));

    const text = svgEl("text", {
      x: r.point.x + 8 / Math.max(zoom, 0.3),
      y: r.point.y - 8 / Math.max(zoom, 0.3),
      class: "constraint-maker-picked-label",
      "pointer-events": "none"
    });
    text.textContent = i === 0 ? "A" : "B";
    selectionOverlay.appendChild(text);
  });

  if (constraintMakerHover) {
    if (
      constraintMakerHover.type ===
        "edge"
    ) {
      selectionOverlay.appendChild(
        svgEl("line", {
          x1:
            constraintMakerHover.a.x,
          y1:
            constraintMakerHover.a.y,
          x2:
            constraintMakerHover.b.x,
          y2:
            constraintMakerHover.b.y,
          class:
            "constraint-maker-hover-edge",
          "pointer-events":
            "none"
        })
      );
    } else {
      selectionOverlay.appendChild(
        svgEl("circle", {
          cx:
            constraintMakerHover.point.x,
          cy:
            constraintMakerHover.point.y,
          r:
            8 /
            Math.max(
              zoom,
              0.3
            ),
          class:
            "constraint-maker-hover-point",
          "pointer-events":
            "none"
        })
      );
    }
  }
}

function addCrossPathDistanceConstraint() {
  const a =
    crossConstraintEndpointA;

  const b =
    crossConstraintEndpointB;

  if (
    !a ||
    !b
  ) {
    toolStatus.textContent =
      "Pick vertex A and vertex B first";
    return;
  }

  const aPath =
    pathForConstraintId(
      a.pathId
    );

  const bPath =
    pathForConstraintId(
      b.pathId
    );

  if (
    !aPath?._anchors?.[
      a.anchor
    ] ||
    !bPath?._anchors?.[
      b.anchor
    ]
  ) {
    toolStatus.textContent =
      "One of the picked vertices no longer exists";
    return;
  }

  const rawValue = Number(crossConstraintDistanceInput.value);

  const value =
    constraintMakerType === "distance"
      ? Math.max(0.01, Number.isFinite(rawValue) ? rawValue : 0.01)
      : (Number.isFinite(rawValue) ? rawValue : 0);

  geometryConstraintCounter += 1;

  const constraint = {
    id:
      `cross-distance-${Date.now()}-${geometryConstraintCounter}`,
    type:
      constraintMakerType === "distance-x"
        ? "cross-distance-x"
        : constraintMakerType === "distance-y"
          ? "cross-distance-y"
          : "cross-distance",
    a: {
      ...a
    },
    b: {
      ...b
    },
    value
  };

  documentGeometryConstraints.push(
    constraint
  );

  enforceDocumentGeometryConstraints(
    new Set([
      `${a.pathId}:${a.anchor}`
    ])
  );

  drawSelection();
  syncGeometryConstraintsPanel();

  recordHistory({
    label:
      "Cross-Path Distance Added",
    detail:
      `${value}px`
  });

  scheduleAutosave();
}

function documentConstraintEndpoint(
  endpoint
) {
  const path =
    pathForConstraintId(
      endpoint?.pathId
    );

  const anchor =
    path?._anchors?.[
      endpoint?.anchor
    ];

  if (
    !path ||
    !anchor
  ) {
    return null;
  }

  return {
    path,
    anchor,
    point:
      canvasPointFromLocal(
        path,
        anchor.x,
        anchor.y
      ),
    key:
      `${endpoint.pathId}:${endpoint.anchor}`
  };
}

function moveDocumentConstraintEndpointToCanvas(
  endpoint,
  canvasPoint
) {
  const resolved =
    documentConstraintEndpoint(
      endpoint
    );

  if (!resolved) return;

  const local =
    localPointFromCanvas(
      resolved.path,
      canvasPoint
    );

  moveConstraintAnchor(
    resolved.path,
    endpoint.anchor,
    local.x,
    local.y
  );

  enforcePathGeometryConstraints(
    resolved.path,
    new Set([
      endpoint.anchor
    ])
  );

  updatePathD(
    resolved.path
  );
}

function enforceCrossPathDistanceConstraint(
  constraint,
  lockedEndpointKeys
) {
  const a =
    documentConstraintEndpoint(
      constraint.a
    );

  const b =
    documentConstraintEndpoint(
      constraint.b
    );

  if (
    !a ||
    !b
  ) {
    return;
  }

  let dx =
    b.point.x -
    a.point.x;

  let dy =
    b.point.y -
    a.point.y;

  let length =
    Math.hypot(
      dx,
      dy
    );

  if (length < 1e-9) {
    dx = 1;
    dy = 0;
    length = 1;
  }

  const ux =
    dx / length;

  const uy =
    dy / length;

  const target =
    Math.max(
      0.01,
      Number(
        constraint.value
      ) || 0.01
    );

  const aLocked =
    lockedEndpointKeys.has(
      a.key
    );

  const bLocked =
    lockedEndpointKeys.has(
      b.key
    );

  if (
    aLocked &&
    !bLocked
  ) {
    moveDocumentConstraintEndpointToCanvas(
      constraint.b,
      {
        x:
          a.point.x +
          ux * target,
        y:
          a.point.y +
          uy * target
      }
    );
  } else if (
    bLocked &&
    !aLocked
  ) {
    moveDocumentConstraintEndpointToCanvas(
      constraint.a,
      {
        x:
          b.point.x -
          ux * target,
        y:
          b.point.y -
          uy * target
      }
    );
  } else {
    moveDocumentConstraintEndpointToCanvas(
      constraint.b,
      {
        x:
          a.point.x +
          ux * target,
        y:
          a.point.y +
          uy * target
      }
    );
  }
}

function enforceDocumentGeometryConstraints(
  lockedEndpointKeys =
    new Set()
) {
  documentGeometryConstraints =
    normalizeDocumentGeometryConstraints(
      documentGeometryConstraints
    );

  for (
    let pass = 0;
    pass < 5;
    pass += 1
  ) {
    documentGeometryConstraints.forEach(
      constraint => {
        if (constraint.type === "cross-distance") {
          enforceCrossPathDistanceConstraint(constraint, lockedEndpointKeys);
        } else if (constraint.type === "cross-distance-x") {
          enforceCrossPathAxisConstraint(constraint, lockedEndpointKeys, "x");
        } else if (constraint.type === "cross-distance-y") {
          enforceCrossPathAxisConstraint(constraint, lockedEndpointKeys, "y");
        }
      }
    );
  }
}

function lockedCrossConstraintKeysForPath(
  path,
  anchorIndices = null
) {
  const id =
    path?.dataset
      ?.constraintPathId;

  if (!id) {
    return new Set();
  }

  if (
    Array.isArray(
      anchorIndices
    )
  ) {
    return new Set(
      anchorIndices.map(
        index =>
          `${id}:${index}`
      )
    );
  }

  const keys =
    new Set();

  documentGeometryConstraints.forEach(
    constraint => {
      if (
        constraint.a?.pathId ===
          id
      ) {
        keys.add(
          `${id}:${constraint.a.anchor}`
        );
      }

      if (
        constraint.b?.pathId ===
          id
      ) {
        keys.add(
          `${id}:${constraint.b.anchor}`
        );
      }
    }
  );

  return keys;
}

function removeDocumentGeometryConstraint(
  id
) {
  documentGeometryConstraints =
    documentGeometryConstraints.filter(
      constraint =>
        constraint.id !== id
    );

  drawSelection();
  syncGeometryConstraintsPanel();

  recordHistory({
    label:
      "Cross-Path Constraint Removed",
    detail:
      "Distance"
  });

  scheduleAutosave();
}

function clearCrossConstraintEndpoints() {
  crossConstraintEndpointA = null;
  crossConstraintEndpointB = null;
  constraintMakerStage = "a";
  constraintMakerActive = false;
  constraintMakerHover = null;
  constraintMakerSelection = null;
  constraintMakerPlacement = null;
  constraintMakerPlacementMode = null;
  updateConstraintMakerUI();
  syncGeometryConstraintsPanel();
}


function remapSelectedVertexRefsForAnchorInsert(
  path,
  insertionIndex
) {
  const pathId =
    path?.dataset
      ?.constraintPathId;

  if (!pathId) return;

  selectedVertexRefs =
    selectedVertexRefs.map(
      ref =>
        ref.pathId ===
            pathId &&
        ref.anchor >=
            insertionIndex
          ? {
              ...ref,
              anchor:
                ref.anchor + 1
            }
          : ref
    );
}

function remapSelectedVertexRefsForAnchorDelete(
  path,
  deletedIndex
) {
  const pathId =
    path?.dataset
      ?.constraintPathId;

  if (!pathId) return;

  selectedVertexRefs =
    selectedVertexRefs
      .filter(
        ref =>
          !(
            ref.pathId ===
              pathId &&
            ref.anchor ===
              deletedIndex
          )
      )
      .map(
        ref =>
          ref.pathId ===
              pathId &&
          ref.anchor >
              deletedIndex
            ? {
                ...ref,
                anchor:
                  ref.anchor - 1
              }
            : ref
      );
}

function remapDocumentGeometryConstraintsForAnchorInsert(
  path,
  insertionIndex
) {
  const id =
    path?.dataset
      ?.constraintPathId;

  if (!id) return;

  documentGeometryConstraints =
    documentGeometryConstraints.map(
      constraint => {
        const next =
          JSON.parse(
            JSON.stringify(
              constraint
            )
          );

        [
          "a",
          "b"
        ].forEach(
          side => {
            if (
              next[side]?.pathId ===
                id &&
              next[side].anchor >=
                insertionIndex
            ) {
              next[side].anchor +=
                1;
            }
          }
        );

        return next;
      }
    );
}

function remapDocumentGeometryConstraintsForAnchorDelete(
  path,
  deletedIndex
) {
  const id =
    path?.dataset
      ?.constraintPathId;

  if (!id) return;

  documentGeometryConstraints =
    documentGeometryConstraints
      .filter(
        constraint =>
          ![
            constraint.a,
            constraint.b
          ].some(
            endpoint =>
              endpoint?.pathId ===
                id &&
              endpoint.anchor ===
                deletedIndex
          )
      )
      .map(
        constraint => {
          const next =
            JSON.parse(
              JSON.stringify(
                constraint
              )
            );

          [
            "a",
            "b"
          ].forEach(
            side => {
              if (
                next[side]?.pathId ===
                  id &&
                next[side].anchor >
                  deletedIndex
              ) {
                next[side].anchor -=
                  1;
              }
            }
          );

          return next;
        }
      );
}

function pruneDocumentGeometryConstraints() {
  documentGeometryConstraints =
    documentGeometryConstraints.filter(
      constraint =>
        documentConstraintEndpoint(
          constraint.a
        ) &&
        documentConstraintEndpoint(
          constraint.b
        )
    );
}

function drawDocumentGeometryConstraints() {
  if (
    !geometryConstraintsPanelRequested
  ) {
    return;
  }

  documentGeometryConstraints.forEach(
    constraint => {
      if (
        !["cross-distance", "cross-distance-x", "cross-distance-y"].includes(
          constraint.type
        )
      ) {
        return;
      }

      const a =
        documentConstraintEndpoint(
          constraint.a
        );

      const b =
        documentConstraintEndpoint(
          constraint.b
        );

      if (
        !a ||
        !b
      ) {
        return;
      }

      let dimensionA = a.point;
      let dimensionB = b.point;

      if (constraint.type === "cross-distance-x") {
        const y = Math.min(a.point.y, b.point.y) - 20 / Math.max(zoom, 0.3);
        dimensionA = { x: a.point.x, y };
        dimensionB = { x: b.point.x, y };

        [a.point, b.point].forEach(point => {
          selectionOverlay.appendChild(svgEl("line", {
            x1: point.x,
            y1: point.y,
            x2: point.x,
            y2: y,
            class: "geometry-cross-extension-line",
            "pointer-events": "none"
          }));
        });
      } else if (constraint.type === "cross-distance-y") {
        const x = Math.max(a.point.x, b.point.x) + 20 / Math.max(zoom, 0.3);
        dimensionA = { x, y: a.point.y };
        dimensionB = { x, y: b.point.y };

        [a.point, b.point].forEach(point => {
          selectionOverlay.appendChild(svgEl("line", {
            x1: point.x,
            y1: point.y,
            x2: x,
            y2: point.y,
            class: "geometry-cross-extension-line",
            "pointer-events": "none"
          }));
        });
      }

      selectionOverlay.appendChild(
        svgEl(
          "line",
          {
            x1: dimensionA.x,
            y1: dimensionA.y,
            x2: dimensionB.x,
            y2: dimensionB.y,
            class:
              "geometry-cross-constraint-line",
            "pointer-events":
              "none"
          }
        )
      );

      const label =
        svgEl(
          "text",
          {
            x:
              (dimensionA.x + dimensionB.x) / 2,
            y:
              (dimensionA.y + dimensionB.y) / 2 -
              10 /
                Math.max(
                  zoom,
                  0.3
                ),
            class:
              "geometry-constraint-label geometry-cross-constraint-label",
            "text-anchor":
              "middle",
            "pointer-events":
              "none"
          }
        );

      const dimensionPrefix =
        constraint.type === "cross-distance-x"
          ? "ΔX "
          : constraint.type === "cross-distance-y"
            ? "ΔY "
            : "";

      label.textContent =
        `${dimensionPrefix}${Number(constraint.value).toFixed(1).replace(/\.0$/, "")} px`;

      selectionOverlay.appendChild(
        label
      );
    }
  );
}

function pathGeometryConstraints(path) {
  if (!path || path.tagName !== "path") return [];
  try {
    const value = JSON.parse(path.dataset.geometryConstraints || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function savePathGeometryConstraints(path, constraints) {
  if (!path || path.tagName !== "path") return;
  path.dataset.geometryConstraints = JSON.stringify(constraints);
}

function selectedConstraintPath() {
  const path = editableSelectedPath();
  return path && Array.isArray(path._anchors) ? path : null;
}

function selectedConstraintVertexIndices() {
  const path =
    selectedConstraintPath();

  if (!path) {
    return [];
  }

  const indices =
    new Set(
      [...selectedAnchorIndices]
        .map(Number)
        .filter(
          index =>
            Number.isInteger(index) &&
            Boolean(
              path._anchors[
                index
              ]
            )
        )
    );

  if (
    Number.isInteger(
      selectedAnchorIndex
    ) &&
    path._anchors[
      selectedAnchorIndex
    ]
  ) {
    indices.add(
      selectedAnchorIndex
    );
  }

  return [
    ...indices
  ];
}

function constraintPointDistance(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function moveConstraintAnchor(path, index, x, y) {
  const anchor = path?._anchors?.[index];
  if (!anchor) return;
  const dx = x - anchor.x;
  const dy = y - anchor.y;
  anchor.x += dx;
  anchor.y += dy;
  anchor.inX += dx;
  anchor.inY += dy;
  anchor.outX += dx;
  anchor.outY += dy;
}

function signedConstraintAngle(a, b, c) {
  let delta =
    Math.atan2(c.y - b.y, c.x - b.x) -
    Math.atan2(a.y - b.y, a.x - b.x);

  while (delta <= -Math.PI) delta += Math.PI * 2;
  while (delta > Math.PI) delta -= Math.PI * 2;
  return delta;
}

function addDistanceGeometryConstraint() {
  const path = selectedConstraintPath();
  const indices = selectedConstraintVertexIndices();

  if (!path || indices.length !== 2) {
    toolStatus.textContent = "Select exactly 2 path vertices";
    return;
  }

  const value = Math.max(
    0.01,
    Number(geometryConstraintDistanceInput.value) || 0.01
  );

  const constraints = pathGeometryConstraints(path);
  geometryConstraintCounter += 1;

  constraints.push({
    id: `distance-${Date.now()}-${geometryConstraintCounter}`,
    type: "distance",
    a: indices[0],
    b: indices[1],
    value
  });

  savePathGeometryConstraints(path, constraints);
  enforcePathGeometryConstraints(path, new Set([indices[0]]));
  updatePathD(path);
  drawSelection();
  syncGeometryConstraintsPanel();

  recordHistory({
    label: "Distance Constraint Added",
    detail: `${value}px`
  });
  scheduleAutosave();
}

function addAngleGeometryConstraint() {
  const path = selectedConstraintPath();
  const indices = selectedConstraintVertexIndices();

  if (!path || indices.length !== 3) {
    toolStatus.textContent = "Select exactly 3 path vertices";
    return;
  }

  const value = Math.max(
    0.1,
    Math.min(
      179.9,
      Number(geometryConstraintAngleInput.value) || 90
    )
  );

  const a = path._anchors[indices[0]];
  const pivot = path._anchors[indices[1]];
  const c = path._anchors[indices[2]];
  const signed = signedConstraintAngle(a, pivot, c);

  const constraints = pathGeometryConstraints(path);
  geometryConstraintCounter += 1;

  constraints.push({
    id: `angle-${Date.now()}-${geometryConstraintCounter}`,
    type: "angle",
    a: indices[0],
    pivot: indices[1],
    c: indices[2],
    value,
    sign: signed < 0 ? -1 : 1
  });

  savePathGeometryConstraints(path, constraints);
  enforcePathGeometryConstraints(path, new Set([indices[0], indices[1]]));
  updatePathD(path);
  drawSelection();
  syncGeometryConstraintsPanel();

  recordHistory({
    label: "Angle Constraint Added",
    detail: `${value}°`
  });
  scheduleAutosave();
}

function enforceDistanceConstraint(path, constraint, locked) {
  const a = path._anchors[constraint.a];
  const b = path._anchors[constraint.b];
  if (!a || !b) return;

  const target = Math.max(0.01, Number(constraint.value) || 0.01);
  let dx = b.x - a.x;
  let dy = b.y - a.y;
  let length = Math.hypot(dx, dy);

  if (length < 1e-9) {
    dx = 1;
    dy = 0;
    length = 1;
  }

  const ux = dx / length;
  const uy = dy / length;
  const aLocked = locked.has(constraint.a);
  const bLocked = locked.has(constraint.b);

  if (aLocked && !bLocked) {
    moveConstraintAnchor(
      path,
      constraint.b,
      a.x + ux * target,
      a.y + uy * target
    );
  } else if (bLocked && !aLocked) {
    moveConstraintAnchor(
      path,
      constraint.a,
      b.x - ux * target,
      b.y - uy * target
    );
  } else {
    moveConstraintAnchor(
      path,
      constraint.b,
      a.x + ux * target,
      a.y + uy * target
    );
  }
}

function enforceAngleConstraint(path, constraint, locked) {
  const a = path._anchors[constraint.a];
  const pivot = path._anchors[constraint.pivot];
  const c = path._anchors[constraint.c];
  if (!a || !pivot || !c) return;

  const radians =
    Math.max(0.1, Math.min(179.9, Number(constraint.value) || 90)) *
    Math.PI / 180 *
    (Number(constraint.sign) < 0 ? -1 : 1);

  const aLocked = locked.has(constraint.a);
  const cLocked = locked.has(constraint.c);

  if (cLocked && !aLocked) {
    const angle =
      Math.atan2(c.y - pivot.y, c.x - pivot.x) - radians;
    const radius = Math.max(0.01, constraintPointDistance(pivot, a));

    moveConstraintAnchor(
      path,
      constraint.a,
      pivot.x + Math.cos(angle) * radius,
      pivot.y + Math.sin(angle) * radius
    );
  } else {
    const angle =
      Math.atan2(a.y - pivot.y, a.x - pivot.x) + radians;
    const radius = Math.max(0.01, constraintPointDistance(pivot, c));

    moveConstraintAnchor(
      path,
      constraint.c,
      pivot.x + Math.cos(angle) * radius,
      pivot.y + Math.sin(angle) * radius
    );
  }
}

function enforcePathGeometryConstraints(path, lockedIndices = new Set()) {
  if (
    !path ||
    path.tagName !== "path" ||
    !Array.isArray(path._anchors)
  ) {
    return;
  }

  const constraints = pathGeometryConstraints(path);

  for (let pass = 0; pass < 5; pass += 1) {
    constraints.forEach(constraint => {
      if (constraint.type === "distance") {
        enforceDistanceConstraint(path, constraint, lockedIndices);
      } else if (constraint.type === "angle") {
        enforceAngleConstraint(path, constraint, lockedIndices);
      }
    });
  }
}

function removeGeometryConstraint(id) {
  const path = selectedConstraintPath();
  if (!path) return;

  savePathGeometryConstraints(
    path,
    pathGeometryConstraints(path).filter(constraint => constraint.id !== id)
  );

  drawSelection();
  syncGeometryConstraintsPanel();
  recordHistory({ label: "Constraint Removed", detail: "Path geometry" });
  scheduleAutosave();
}

function clearSelectedPathGeometryConstraints() {
  const path = selectedConstraintPath();
  if (!path) return;

  savePathGeometryConstraints(path, []);
  drawSelection();
  syncGeometryConstraintsPanel();
  recordHistory({ label: "Constraints Cleared", detail: "Path geometry" });
  scheduleAutosave();
}

function drawPathGeometryConstraints(path) {
  if (
    !path ||
    path.tagName !== "path" ||
    !Array.isArray(path._anchors)
  ) {
    return;
  }

  pathGeometryConstraints(path).forEach(constraint => {
    if (constraint.type === "distance") {
      const a = path._anchors[constraint.a];
      const b = path._anchors[constraint.b];
      if (!a || !b) return;

      const ca = canvasPointFromLocal(path, a.x, a.y);
      const cb = canvasPointFromLocal(path, b.x, b.y);

      selectionOverlay.appendChild(
        svgEl("line", {
          x1: ca.x,
          y1: ca.y,
          x2: cb.x,
          y2: cb.y,
          class: "geometry-constraint-line",
          "pointer-events": "none"
        })
      );

      const label = svgEl("text", {
        x: (ca.x + cb.x) / 2,
        y: (ca.y + cb.y) / 2 - 9 / Math.max(zoom, 0.3),
        class: "geometry-constraint-label",
        "text-anchor": "middle",
        "pointer-events": "none"
      });

      label.textContent =
        `${Number(constraint.value).toFixed(1).replace(/\.0$/, "")} px`;

      selectionOverlay.appendChild(label);
    }

    if (constraint.type === "angle") {
      const a = path._anchors[constraint.a];
      const pivot = path._anchors[constraint.pivot];
      const c = path._anchors[constraint.c];
      if (!a || !pivot || !c) return;

      const ca = canvasPointFromLocal(path, a.x, a.y);
      const cp = canvasPointFromLocal(path, pivot.x, pivot.y);

      const radius = 24 / Math.max(zoom, 0.3);
      const startAngle = Math.atan2(ca.y - cp.y, ca.x - cp.x);
      const sweep =
        Number(constraint.value) *
        Math.PI / 180 *
        (Number(constraint.sign) < 0 ? -1 : 1);

      const points = [];
      for (let i = 0; i <= 18; i += 1) {
        const angle = startAngle + sweep * i / 18;
        points.push(
          `${cp.x + Math.cos(angle) * radius},${cp.y + Math.sin(angle) * radius}`
        );
      }

      selectionOverlay.appendChild(
        svgEl("polyline", {
          points: points.join(" "),
          class: "geometry-constraint-angle",
          fill: "none",
          "pointer-events": "none"
        })
      );

      const midAngle = startAngle + sweep / 2;
      const labelRadius = radius + 13 / Math.max(zoom, 0.3);

      const label = svgEl("text", {
        x: cp.x + Math.cos(midAngle) * labelRadius,
        y: cp.y + Math.sin(midAngle) * labelRadius,
        class: "geometry-constraint-label",
        "text-anchor": "middle",
        "dominant-baseline": "middle",
        "pointer-events": "none"
      });

      label.textContent =
        `${Number(constraint.value).toFixed(1).replace(/\.0$/, "")}°`;

      selectionOverlay.appendChild(label);
    }
  });
}

function renderGeometryConstraintList() {
  geometryConstraintList.replaceChildren();

  const path = selectedConstraintPath();

  if (!path) {
    const empty = document.createElement("div");
    empty.className = "geometry-constraint-empty";
    empty.textContent = "Select one editable path.";
    geometryConstraintList.appendChild(empty);
    return;
  }

  const constraints = pathGeometryConstraints(path);

  if (
    !constraints.length &&
    !documentGeometryConstraints.length
  ) {
    const empty = document.createElement("div");
    empty.className = "geometry-constraint-empty";
    empty.textContent = "No constraints on this path or between paths.";
    geometryConstraintList.appendChild(empty);
    return;
  }

  constraints.forEach(constraint => {
    const row = document.createElement("div");
    row.className = "geometry-constraint-row";

    const text = document.createElement("span");
    if (constraint.type === "distance") {
      text.textContent =
        `Distance V${constraint.a + 1}–V${constraint.b + 1}: ${Number(constraint.value).toFixed(1).replace(/\.0$/, "")} px`;
    } else {
      text.textContent =
        `Angle V${constraint.a + 1}–V${constraint.pivot + 1}–V${constraint.c + 1}: ${Number(constraint.value).toFixed(1).replace(/\.0$/, "")}°`;
    }

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.title = "Remove constraint";
    remove.addEventListener("click", () => removeGeometryConstraint(constraint.id));

    row.append(text, remove);
    geometryConstraintList.appendChild(row);
  });

  documentGeometryConstraints
    .filter(
      constraint =>
        ["cross-distance", "cross-distance-x", "cross-distance-y"].includes(
          constraint.type
        )
    )
    .forEach(
      constraint => {
        const aPath =
          pathForConstraintId(
            constraint.a.pathId
          );

        const bPath =
          pathForConstraintId(
            constraint.b.pathId
          );

        if (
          !aPath ||
          !bPath
        ) {
          return;
        }

        const row =
          document.createElement(
            "div"
          );

        row.className =
          "geometry-constraint-row geometry-cross-constraint-row";

        const text =
          document.createElement(
            "span"
          );

        text.textContent =
          `Cross distance ${aPath.dataset.name || "Path"} V${constraint.a.anchor + 1} ↔ ${bPath.dataset.name || "Path"} V${constraint.b.anchor + 1}: ${Number(constraint.value).toFixed(1).replace(/\.0$/, "")} px`;

        const remove =
          document.createElement(
            "button"
          );

        remove.type =
          "button";

        remove.textContent =
          "×";

        remove.title =
          "Remove cross-path constraint";

        remove.addEventListener(
          "click",
          () =>
            removeDocumentGeometryConstraint(
              constraint.id
            )
        );

        row.append(
          text,
          remove
        );

        geometryConstraintList.appendChild(
          row
        );
      }
    );
}

function syncGeometryConstraintsPanel() {
  geometryConstraintsPanel.hidden = !geometryConstraintsPanelRequested;

  document
    .querySelectorAll(".geometry-constraints-tool")
    .forEach(button => {
      button.classList.toggle("active", geometryConstraintsPanelRequested);
    });

  crossConstraintAReadout.textContent =
    constraintEndpointLabel(
      crossConstraintEndpointA,
      "A"
    );

  crossConstraintBReadout.textContent =
    constraintEndpointLabel(
      crossConstraintEndpointB,
      "B"
    );

  updateConstraintMakerUI();
  renderGeometryConstraintList();
  requestAnimationFrame(positionGeometryConstraintsPanel);
}

function positionGeometryConstraintsPanel() {
  if (geometryConstraintsPanel.hidden) return;

  if (geometryConstraintsPanelManualPosition) {
    geometryConstraintsPanel.style.left =
      `${geometryConstraintsPanelManualPosition.left}px`;
    geometryConstraintsPanel.style.top =
      `${geometryConstraintsPanelManualPosition.top}px`;
    return;
  }

  const stageRect = stage.getBoundingClientRect();
  const panelRect = geometryConstraintsPanel.getBoundingClientRect();

  geometryConstraintsPanel.style.left =
    `${Math.max(8, stageRect.width - panelRect.width - 14)}px`;
  geometryConstraintsPanel.style.top = "12px";
}

setDistanceConstraintButton.addEventListener(
  "click",
  addDistanceGeometryConstraint
);

captureCrossConstraintAButton.addEventListener(
  "click",
  () =>
    captureCrossConstraintEndpoint(
      "a"
    )
);

captureCrossConstraintBButton.addEventListener(
  "click",
  () =>
    captureCrossConstraintEndpoint(
      "b"
    )
);

constraintMakerTypeButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (
      button.dataset.constraintMakerType !==
        "auto"
    ) {
      return;
    }
    constraintMakerType =
      "auto";

    constraintMakerSelectedEdges = [];
    constraintMakerAnglePlacement = null;
    constraintMakerPlacement = null;
    constraintMakerPlacementMode = null;
    constraintMakerPendingPlacement = null;

    hideConstraintValuePopup();
    updateConstraintMakerUI();

    if (
      geometryConstraintsPanelRequested
    ) {
      beginConstraintMaker();
    }
  });
});

startConstraintMakerButton.addEventListener("click", () => {
  if (constraintMakerActive) stopConstraintMaker();
  else beginConstraintMaker();
});

setCrossPathDistanceConstraintButton.addEventListener(
  "click",
  addCrossPathDistanceConstraint
);

clearCrossConstraintEndpointsButton.addEventListener(
  "click",
  clearCrossConstraintEndpoints
);

setAngleConstraintButton.addEventListener(
  "click",
  addAngleGeometryConstraint
);

clearGeometryConstraintsButton.addEventListener(
  "click",
  clearSelectedPathGeometryConstraints
);

closeGeometryConstraintsButton.addEventListener("click", () => {
    constraintToolPersistentActive = false;
    clearConstraintInteractionPreview();
    constraintMakerActive = false;

  geometryConstraintsPanelRequested = false;
  constraintToolPersistentActive = false;
  clearConstraintInteractionPreview();
  constraintMakerActive = false;
  stopConstraintMaker();
  syncGeometryConstraintsPanel();
});

geometryConstraintsPanel.addEventListener("pointerdown", event => {
  if (
    event.button !== 0 ||
    !event.target.closest("[data-geometry-constraints-drag='true']") ||
    event.target.closest("button, input, select")
  ) {
    return;
  }

  const rect = geometryConstraintsPanel.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();

  geometryConstraintsPanelDrag = {
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    stageLeft: stageRect.left,
    stageTop: stageRect.top
  };

  geometryConstraintsPanel.setPointerCapture(event.pointerId);
  event.preventDefault();
});

geometryConstraintsPanel.addEventListener("pointermove", event => {
  if (
    !geometryConstraintsPanelDrag ||
    geometryConstraintsPanelDrag.pointerId !== event.pointerId
  ) {
    return;
  }

  geometryConstraintsPanelManualPosition = {
    left: Math.max(
      8,
      event.clientX -
        geometryConstraintsPanelDrag.stageLeft -
        geometryConstraintsPanelDrag.offsetX
    ),
    top: Math.max(
      8,
      event.clientY -
        geometryConstraintsPanelDrag.stageTop -
        geometryConstraintsPanelDrag.offsetY
    )
  };

  positionGeometryConstraintsPanel();
});

geometryConstraintsPanel.addEventListener("pointerup", () => {
  geometryConstraintsPanelDrag = null;
});


function isArtBrushObject(
  element
) {
  return Boolean(
    element &&
    element.dataset.artBrush ===
      "true"
  );
}

function selectedArtBrushObject() {
  return (
    selectedItems.length === 1 &&
    isArtBrushObject(
      selectedItems[0]
    )
  )
    ? selectedItems[0]
    : null;
}

function artBrushSettings(
  element
) {
  if (
    !isArtBrushObject(
      element
    )
  ) {
    return null;
  }

  try {
    return JSON.parse(
      element.dataset.artBrushSettings ||
      "{}"
    );
  } catch {
    return null;
  }
}

function normalizeArtBrushSettings(
  settings = {}
) {
  return {
    presetId:
      settings.presetId ||
      "",
    spacing:
      Math.max(
        1,
        Math.min(
          1000,
          Number(settings.spacing) ||
          40
        )
      ),
    scale:
      Math.max(
        0.01,
        Math.min(
          10,
          Number(settings.scale) ||
          1
        )
      ),
    offset:
      Math.max(
        -1000,
        Math.min(
          1000,
          Number(settings.offset) ||
          0
        )
      ),
    rotation:
      Math.max(
        -180,
        Math.min(
          180,
          Number(settings.rotation) ||
          0
        )
      )
  };
}

function artBrushPresetById(
  id
) {
  return (
    artBrushPresets.find(
      preset =>
        preset.id === id
    ) ||
    null
  );
}

function renderArtBrushPresetOptions() {
  artBrushPresetSelect
    .replaceChildren();

  if (!artBrushPresets.length) {
    const option =
      document.createElement(
        "option"
      );

    option.value =
      "";

    option.textContent =
      "No brushes yet";

    artBrushPresetSelect
      .appendChild(
        option
      );

    return;
  }

  artBrushPresets
    .forEach(
      preset => {
        const option =
          document.createElement(
            "option"
          );

        option.value =
          preset.id;

        option.textContent =
          preset.name;

        artBrushPresetSelect
          .appendChild(
            option
          );
      }
    );
}

function createArtBrushPresetFromSelection() {
  const items =
    topLevelSelectedItems();

  if (!items.length) {
    toolStatus.textContent =
      "Select vector artwork first";
    return null;
  }

  if (
    items.some(
      item =>
        isRasterImageElement(
          item
        ) ||
        isArtBrushObject(
          item
        ) ||
        isThreeDExtrude(
          item
        )
    )
  ) {
    toolStatus.textContent =
      "Art Brushes require ordinary vector artwork";
    return null;
  }

  const wrapper =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  items.forEach(
    item =>
      wrapper.appendChild(
        item.cloneNode(
          true
        )
      )
  );

  const serialized =
    serializeElementForProject(
      wrapper
    );

  artBrushPresetCounter +=
    1;

  const preset = {
    id:
      `art-brush-${Date.now()}-${artBrushPresetCounter}`,
    name:
      `Art Brush ${artBrushPresetCounter}`,
    source:
      serialized
  };

  artBrushPresets.push(
    preset
  );

  renderArtBrushPresetOptions();

  artBrushPresetSelect.value =
    preset.id;

  artBrushPanelRequested =
    true;

  syncArtBrushPanel();

  scheduleAutosave();

  toolStatus.textContent =
    `${preset.name} created`;

  return preset;
}

function artBrushGuideData(
  element
) {
  try {
    return JSON.parse(
      element.dataset.artBrushGuide ||
      "null"
    );
  } catch {
    return null;
  }
}

function artBrushGuideElement(
  element
) {
  const data =
    artBrushGuideData(
      element
    );

  return data
    ? createElementFromProject(
        data,
        false
      )
    : null;
}

function artBrushGeometryLength(
  guide
) {
  if (!guide) return 0;

  if (
    typeof guide.getTotalLength ===
      "function"
  ) {
    try {
      return guide.getTotalLength();
    } catch {}
  }

  if (guide.tagName === "line") {
    const x1 =
      Number(
        guide.getAttribute("x1")
      ) || 0;
    const y1 =
      Number(
        guide.getAttribute("y1")
      ) || 0;
    const x2 =
      Number(
        guide.getAttribute("x2")
      ) || 0;
    const y2 =
      Number(
        guide.getAttribute("y2")
      ) || 0;

    return Math.hypot(
      x2 - x1,
      y2 - y1
    );
  }

  return 0;
}

function artBrushPointAtLength(
  guide,
  distance
) {
  if (!guide) {
    return {
      x: 0,
      y: 0
    };
  }

  if (
    typeof guide.getPointAtLength ===
      "function"
  ) {
    try {
      const p =
        guide.getPointAtLength(
          distance
        );

      return {
        x: p.x,
        y: p.y
      };
    } catch {}
  }

  if (guide.tagName === "line") {
    const x1 =
      Number(
        guide.getAttribute("x1")
      ) || 0;
    const y1 =
      Number(
        guide.getAttribute("y1")
      ) || 0;
    const x2 =
      Number(
        guide.getAttribute("x2")
      ) || 0;
    const y2 =
      Number(
        guide.getAttribute("y2")
      ) || 0;

    const total =
      Math.hypot(
        x2 - x1,
        y2 - y1
      ) || 1;

    const t =
      Math.max(
        0,
        Math.min(
          1,
          distance / total
        )
      );

    return {
      x:
        x1 +
        (x2 - x1) * t,
      y:
        y1 +
        (y2 - y1) * t
    };
  }

  return {
    x: 0,
    y: 0
  };
}

function artBrushPathCandidate(
  element
) {
  if (!element) return false;

  return (
    element.tagName ===
      "path" ||
    element.tagName ===
      "line"
  );
}


function artBrushLeafElements(
  root
) {
  const leaves = [];

  const walk =
    node => {
      if (
        !node ||
        !(node instanceof SVGElement)
      ) {
        return;
      }

      if (node.tagName === "g") {
        [
          ...node.children
        ].forEach(
          walk
        );
        return;
      }

      leaves.push(
        node
      );
    };

  walk(root);

  return leaves;
}

function artBrushRawGeometryForElement(
  element
) {
  if (
    !element ||
    element.tagName === "text" ||
    isRasterImageElement(
      element
    )
  ) {
    return null;
  }

  if (
    element.tagName ===
      "path"
  ) {
    normalizePathForEditing(
      element
    );

    if (
      Array.isArray(
        element._anchors
      ) &&
      element._anchors.length >= 2
    ) {
      return {
        anchors:
          element._anchors.map(
            cloneAnchor
          ),
        closed:
          element.dataset.closed ===
            "true" ||
          element
            .getAttribute("d")
            ?.trim()
            .toLowerCase()
            .endsWith("z")
      };
    }

    return null;
  }

  if (
    element.tagName ===
      "rect"
  ) {
    return {
      anchors:
        rectanglePathAnchors(
          element
        ),
      closed: true
    };
  }

  if (
    element.tagName ===
      "ellipse"
  ) {
    return {
      anchors:
        ellipsePathAnchors(
          element
        ),
      closed: true
    };
  }

  if (
    element.tagName ===
      "polygon"
  ) {
    return {
      anchors:
        polygonPathAnchors(
          element
        ),
      closed: true
    };
  }

  if (
    element.tagName ===
      "line"
  ) {
    return {
      anchors:
        linePathAnchors(
          element
        ),
      closed: false
    };
  }

  return null;
}

function artBrushTransformPointByMatrix(
  point,
  matrix
) {
  if (!matrix) {
    return {
      x: point.x,
      y: point.y
    };
  }

  const transformed =
    new DOMPoint(
      point.x,
      point.y
    ).matrixTransform(
      matrix
    );

  return {
    x: transformed.x,
    y: transformed.y
  };
}

function artBrushTransformAnchorByMatrix(
  anchor,
  matrix
) {
  const point =
    artBrushTransformPointByMatrix(
      {
        x: anchor.x,
        y: anchor.y
      },
      matrix
    );

  const handleIn =
    artBrushTransformPointByMatrix(
      {
        x: anchor.inX,
        y: anchor.inY
      },
      matrix
    );

  const handleOut =
    artBrushTransformPointByMatrix(
      {
        x: anchor.outX,
        y: anchor.outY
      },
      matrix
    );

  return {
    x: point.x,
    y: point.y,
    inX:
      handleIn.x,
    inY:
      handleIn.y,
    outX:
      handleOut.x,
    outY:
      handleOut.y
  };
}

function artBrushWarpPoint(
  guide,
  total,
  sourceBounds,
  settings,
  point
) {
  const width =
    Math.max(
      1e-6,
      sourceBounds.width
    );

  const centerX =
    sourceBounds.x +
    width / 2;

  const centerY =
    sourceBounds.y +
    sourceBounds.height /
      2;

  const rotation =
    Number(
      settings.rotation
    ) *
    Math.PI /
    180;

  const cos =
    Math.cos(
      rotation
    );

  const sin =
    Math.sin(
      rotation
    );

  const dx =
    point.x - centerX;
  const dy =
    point.y - centerY;

  const rotatedX =
    dx * cos -
    dy * sin;

  const rotatedY =
    dx * sin +
    dy * cos;

  const inset =
    Math.max(
      0,
      Math.min(
        total / 2 - 0.0001,
        Number(
          settings.spacing
        ) || 0
      )
    );

  const usable =
    Math.max(
      1e-6,
      total -
        inset * 2
    );

  const normalizedX =
    (
      rotatedX *
        settings.scale +
      width / 2
    ) / width;

  const distance =
    Math.max(
      0,
      Math.min(
        total,
        inset +
          normalizedX *
            usable
      )
    );

  const tangentDelta =
    Math.max(
      0.5,
      Math.min(
        3,
        total / 200
      )
    );

  const before =
    artBrushPointAtLength(
      guide,
      Math.max(
        0,
        distance -
          tangentDelta
      )
    );

  const after =
    artBrushPointAtLength(
      guide,
      Math.min(
        total,
        distance +
          tangentDelta
      )
    );

  const angle =
    Math.atan2(
      after.y -
        before.y,
      after.x -
        before.x
    );

  const tangent =
    {
      x:
        Math.cos(
          angle
        ),
      y:
        Math.sin(
          angle
        )
    };

  const normal =
    {
      x:
        -tangent.y,
      y:
        tangent.x
    };

  const base =
    artBrushPointAtLength(
      guide,
      distance
    );

  const lateral =
    rotatedY *
      settings.scale +
    settings.offset;

  return {
    x:
      base.x +
      normal.x *
        lateral,
    y:
      base.y +
      normal.y *
        lateral
  };
}

function artBrushBuildWarpedPath(
  sourceElement,
  matrix,
  guide,
  total,
  sourceBounds,
  settings
) {
  const raw =
    artBrushRawGeometryForElement(
      sourceElement
    );

  if (
    !raw ||
    !Array.isArray(
      raw.anchors
    ) ||
    raw.anchors.length < 2
  ) {
    return null;
  }

  const anchors =
    raw.anchors.map(
      anchor =>
        artBrushTransformAnchorByMatrix(
          anchor,
          matrix
        )
    );

  const warped =
    anchors.map(
      anchor => {
        const point =
          artBrushWarpPoint(
            guide,
            total,
            sourceBounds,
            settings,
            {
              x: anchor.x,
              y: anchor.y
            }
          );

        const handleIn =
          artBrushWarpPoint(
            guide,
            total,
            sourceBounds,
            settings,
            {
              x: anchor.inX,
              y: anchor.inY
            }
          );

        const handleOut =
          artBrushWarpPoint(
            guide,
            total,
            sourceBounds,
            settings,
            {
              x: anchor.outX,
              y: anchor.outY
            }
          );

        return {
          x: point.x,
          y: point.y,
          inX:
            handleIn.x,
          inY:
            handleIn.y,
          outX:
            handleOut.x,
          outY:
            handleOut.y
        };
      }
    );

  const path =
    svgEl("path");

  copyElementAttributes(
    sourceElement,
    path
  );

  path.dataset.groupChild =
    "true";
  path.dataset.editorPath =
    "true";
  path.dataset.closed =
    raw.closed
      ? "true"
      : "false";

  if (
    raw.closed ||
    sourceElement.dataset.shape ===
      "true"
  ) {
    path.dataset.shape =
      "true";
  } else {
    delete path.dataset.shape;
    if (
      !path.getAttribute(
        "fill"
      )
    ) {
      path.setAttribute(
        "fill",
        "none"
      );
    }
  }

  path._anchors =
    warped;
  updatePathD(path);

  return path;
}

function renderArtBrushObject(
  brush
) {
  if (
    !isArtBrushObject(
      brush
    )
  ) {
    return;
  }

  const settings =
    normalizeArtBrushSettings(
      artBrushSettings(
        brush
      ) || {}
    );

  const preset =
    artBrushPresetById(
      settings.presetId
    );

  const guide =
    artBrushGuideElement(
      brush
    );

  if (
    !preset ||
    !guide
  ) {
    return;
  }

  brush.replaceChildren();

  const hiddenGuide =
    guide.cloneNode(
      true
    );

  hiddenGuide.dataset.groupChild =
    "true";
  hiddenGuide.setAttribute(
    "visibility",
    "hidden"
  );
  hiddenGuide.setAttribute(
    "pointer-events",
    "none"
  );

  brush.appendChild(
    hiddenGuide
  );

  const source =
    createElementFromProject(
      preset.source,
      false
    );

  source.dataset.groupChild =
    "true";
  source.setAttribute(
    "visibility",
    "hidden"
  );
  source.setAttribute(
    "pointer-events",
    "none"
  );

  brush.appendChild(
    source
  );

  const sourceBounds =
    editableLocalBounds(
      source
    );

  const total =
    artBrushGeometryLength(
      guide
    );

  if (
    total <= 0 ||
    sourceBounds.width <= 0
  ) {
    source.remove();
    return;
  }

  const rootCTM =
    source.getCTM();

  artBrushLeafElements(
    source
  ).forEach(
    child => {
      const childCTM =
        child.getCTM();

      if (
        !rootCTM ||
        !childCTM
      ) {
        return;
      }

      const matrix =
        rootCTM.inverse().multiply(
          childCTM
        );

      const warpedPath =
        artBrushBuildWarpedPath(
          child,
          matrix,
          guide,
          total,
          sourceBounds,
          settings
        );

      if (
        warpedPath
      ) {
        brush.appendChild(
          warpedPath
        );
      }
    }
  );

  source.remove();

  brush.dataset.artBrushSettings =
    JSON.stringify(
      settings
    );

  applyObjectTransform(
    brush
  );
}
function applyArtBrushToSelectedPath() {
  const items =
    topLevelSelectedItems();

  if (
    items.length !== 1 ||
    !artBrushPathCandidate(
      items[0]
    )
  ) {
    toolStatus.textContent =
      "Select one path or line";
    return null;
  }

  const preset =
    artBrushPresetById(
      artBrushPresetSelect.value
    );

  if (!preset) {
    toolStatus.textContent =
      "Create or choose an Art Brush first";
    return null;
  }

  const guide =
    items[0];

  const brush =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  objectCounter += 1;

  brush.dataset.object =
    "true";
  brush.dataset.group =
    "true";
  brush.dataset.artBrush =
    "true";
  brush.dataset.name =
    `Art Brush ${objectCounter}`;
  brush.dataset.tx =
    "0";
  brush.dataset.ty =
    "0";
  brush.dataset.rotation =
    "0";
  brush.dataset.scaleX =
    "1";
  brush.dataset.scaleY =
    "1";
  brush.dataset.hidden =
    "false";
  brush.dataset.locked =
    "false";

  brush.dataset.artBrushGuide =
    JSON.stringify(
      serializeElementForProject(
        guide
      )
    );

  brush.dataset.artBrushSettings =
    JSON.stringify(
      normalizeArtBrushSettings({
        presetId:
          preset.id,
        spacing:
          artBrushSpacing.value,
        scale:
          Number(
            artBrushScale.value
          ) / 100,
        offset:
          artBrushOffset.value,
        rotation:
          artBrushRotation.value
      })
    );

  art.insertBefore(
    brush,
    guide.nextSibling
  );

  guide.remove();

  renderArtBrushObject(
    brush
  );

  setSelection(
    [brush],
    brush
  );

  artBrushPanelRequested =
    true;

  syncArtBrushPanel();
  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "Art Brush Applied",
    detail:
      `${preset.name} bent along path`
  });

  scheduleAutosave();

  return brush;
}

function updateSelectedArtBrushLive(
  record = false
) {
  const brush =
    selectedArtBrushObject();

  if (!brush) return;

  const previous =
    normalizeArtBrushSettings(
      artBrushSettings(
        brush
      ) || {}
    );

  const settings =
    normalizeArtBrushSettings({
      presetId:
        artBrushPresetSelect.value ||
        previous.presetId,
      spacing:
        artBrushSpacing.value,
      scale:
        Number(
          artBrushScale.value
        ) / 100,
      offset:
        artBrushOffset.value,
      rotation:
        artBrushRotation.value
    });

  brush.dataset.artBrushSettings =
    JSON.stringify(
      settings
    );

  renderArtBrushObject(
    brush
  );

  drawSelection();
  renderLayers();

  if (record) {
    recordHistory({
      label:
        "Art Brush Updated",
      detail:
        `${Math.round(settings.spacing)}px inset`
    });
  } else {
    scheduleAutosave();
  }
}

function expandArtBrushToVectors(
  brush =
    selectedArtBrushObject()
) {
  if (!brush) return false;

  const parent =
    brush.parentNode;

  const created = [];

  [
    ...brush.children
  ]
    .filter(
      child =>
        child.getAttribute(
          "visibility"
        ) !== "hidden"
    )
    .forEach(
      child => {
        const clone =
          child.cloneNode(
            true
          );

        clone.dataset.object =
          "true";

        delete clone.dataset
          .groupChild;

        parent.insertBefore(
          clone,
          brush
        );

        created.push(
          clone
        );
      }
    );

  brush.remove();

  setSelection(
    created,
    created[
      created.length - 1
    ] || null
  );

  artBrushPanelRequested =
    false;

  artBrushPanel.hidden =
    true;

  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "Art Brush Expanded",
    detail:
      `${created.length} vector instances`
  });

  scheduleAutosave();

  return true;
}

function syncArtBrushPanel() {
  const brush =
    selectedArtBrushObject();

  artBrushPanel.hidden =
    !artBrushPanelRequested;

  document
    .querySelectorAll(
      ".art-brush-tool"
    )
    .forEach(
      button =>
        button.classList.toggle(
          "active",
          artBrushPanelRequested
        )
    );

  renderArtBrushPresetOptions();

  if (brush) {
    const settings =
      normalizeArtBrushSettings(
        artBrushSettings(
          brush
        ) || {}
      );

    artBrushPresetSelect.value =
      settings.presetId;

    artBrushSpacing.value =
      settings.spacing;

    artBrushScale.value =
      Math.round(
        settings.scale * 100
      );

    artBrushOffset.value =
      settings.offset;

    artBrushRotation.value =
      settings.rotation;
  }

  requestAnimationFrame(
    positionArtBrushPanel
  );
}

function positionArtBrushPanel() {
  if (
    artBrushPanel.hidden
  ) {
    return;
  }

  if (
    artBrushPanelManualPosition
  ) {
    artBrushPanel.style.left =
      `${artBrushPanelManualPosition.left}px`;

    artBrushPanel.style.top =
      `${artBrushPanelManualPosition.top}px`;

    return;
  }

  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    artBrushPanel.getBoundingClientRect();

  artBrushPanel.style.left =
    `${Math.max(
      8,
      (
        stageRect.width -
        panelRect.width
      ) / 2
    )}px`;

  artBrushPanel.style.top =
    "12px";
}

function beginArtBrushPanelDrag(
  event
) {
  if (event.button !== 0) return;

  const rect =
    artBrushPanel.getBoundingClientRect();

  const stageRect =
    stage.getBoundingClientRect();

  artBrushPanelDrag = {
    pointerId:
      event.pointerId,
    offsetX:
      event.clientX -
      rect.left,
    offsetY:
      event.clientY -
      rect.top,
    stageLeft:
      stageRect.left,
    stageTop:
      stageRect.top
  };

  artBrushPanel.setPointerCapture(
    event.pointerId
  );

  event.preventDefault();
}

function updateArtBrushPanelDrag(
  event
) {
  if (
    !artBrushPanelDrag ||
    artBrushPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  artBrushPanelManualPosition = {
    left:
      Math.max(
        8,
        event.clientX -
          artBrushPanelDrag.stageLeft -
          artBrushPanelDrag.offsetX
      ),
    top:
      Math.max(
        8,
        event.clientY -
          artBrushPanelDrag.stageTop -
          artBrushPanelDrag.offsetY
      )
  };

  positionArtBrushPanel();
}

function endArtBrushPanelDrag(
  event
) {
  if (
    !artBrushPanelDrag ||
    artBrushPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  if (
    artBrushPanel.hasPointerCapture(
      event.pointerId
    )
  ) {
    artBrushPanel.releasePointerCapture(
      event.pointerId
    );
  }

  artBrushPanelDrag =
    null;
}

createArtBrushPresetButton
  .addEventListener(
    "click",
    createArtBrushPresetFromSelection
  );

applyArtBrushButton
  .addEventListener(
    "click",
    applyArtBrushToSelectedPath
  );

expandArtBrushButton
  .addEventListener(
    "click",
    () =>
      expandArtBrushToVectors()
  );

closeArtBrushButton
  .addEventListener(
    "click",
    () => {
      artBrushPanelRequested =
        false;

      syncArtBrushPanel();
    }
  );

[
  artBrushPresetSelect,
  artBrushSpacing,
  artBrushScale,
  artBrushOffset,
  artBrushRotation
].forEach(
  control => {
    control.addEventListener(
      "input",
      () =>
        updateSelectedArtBrushLive(
          false
        )
    );

    control.addEventListener(
      "change",
      () =>
        updateSelectedArtBrushLive(
          true
        )
    );
  }
);

artBrushPanel.addEventListener(
  "pointerdown",
  event => {
    if (
      event.target.closest(
        "[data-art-brush-panel-drag='true']"
      ) &&
      !event.target.closest(
        "button, input, select"
      )
    ) {
      beginArtBrushPanelDrag(
        event
      );
    }
  }
);

artBrushPanel.addEventListener(
  "pointermove",
  updateArtBrushPanelDrag
);

artBrushPanel.addEventListener(
  "pointerup",
  endArtBrushPanelDrag
);

artBrushPanel.addEventListener(
  "pointercancel",
  endArtBrushPanelDrag
);


function isThreeDExtrude(element) {
  return Boolean(
    element &&
    element.dataset.threeDExtrude === "true"
  );
}

function selectedThreeDExtrude() {
  return (
    selectedItems.length === 1 &&
    isThreeDExtrude(selectedItems[0])
  )
    ? selectedItems[0]
    : null;
}

function threeDSettings(element) {
  if (!isThreeDExtrude(element)) return null;
  try {
    return JSON.parse(
      element.dataset.threeDSettings || "{}"
    );
  } catch {
    return null;
  }
}

function threeDSourceData(element) {
  if (!isThreeDExtrude(element)) return null;
  try {
    return JSON.parse(
      element.dataset.threeDSource || "null"
    );
  } catch {
    return null;
  }
}

function normalizeThreeDSettings(settings = {}) {
  return {
    depth:
      Math.max(
        0,
        Math.min(
          2000,
          Number(settings.depth) || 0
        )
      ),
    rotateX:
      Math.max(
        -180,
        Math.min(
          180,
          Number(settings.rotateX) || 0
        )
      ),
    rotateY:
      Math.max(
        -180,
        Math.min(
          180,
          Number(settings.rotateY) || 0
        )
      ),
    rotateZ:
      Math.max(
        -180,
        Math.min(
          180,
          Number(settings.rotateZ) || 0
        )
      ),
    moveX:
      Math.max(
        -5000,
        Math.min(
          5000,
          Number(settings.moveX) || 0
        )
      ),
    moveY:
      Math.max(
        -5000,
        Math.min(
          5000,
          Number(settings.moveY) || 0
        )
      ),
    moveZ:
      Math.max(
        -5000,
        Math.min(
          5000,
          Number(settings.moveZ) || 0
        )
      ),
    pivotX:
      Number.isFinite(
        Number(settings.pivotX)
      )
        ? Number(settings.pivotX)
        : null,
    pivotY:
      Number.isFinite(
        Number(settings.pivotY)
      )
        ? Number(settings.pivotY)
        : null,
    frontFill:
      settings.frontFill || null,
    frontStroke:
      settings.frontStroke || null,
    frontStrokeWidth:
      Math.max(
        0,
        Number(settings.frontStrokeWidth) || 0
      ),
    backFill:
      settings.backFill || null,
    backStroke:
      settings.backStroke || null,
    backStrokeWidth:
      Math.max(
        0,
        Number(settings.backStrokeWidth) || 0
      ),
    leftFill:
      settings.leftFill ||
      settings.sideFill ||
      null,
    leftStroke:
      settings.leftStroke ||
      settings.sideStroke ||
      null,
    leftStrokeWidth:
      Math.max(
        0,
        Number(
          settings.leftStrokeWidth ??
          settings.sideStrokeWidth
        ) || 0
      ),
    rightFill:
      settings.rightFill ||
      settings.sideFill ||
      null,
    rightStroke:
      settings.rightStroke ||
      settings.sideStroke ||
      null,
    rightStrokeWidth:
      Math.max(
        0,
        Number(
          settings.rightStrokeWidth ??
          settings.sideStrokeWidth
        ) || 0
      ),
    topFill:
      settings.topFill ||
      settings.sideFill ||
      null,
    topStroke:
      settings.topStroke ||
      settings.sideStroke ||
      null,
    topStrokeWidth:
      Math.max(
        0,
        Number(
          settings.topStrokeWidth ??
          settings.sideStrokeWidth
        ) || 0
      ),
    bottomFill:
      settings.bottomFill ||
      settings.sideFill ||
      null,
    bottomStroke:
      settings.bottomStroke ||
      settings.sideStroke ||
      null,
    bottomStrokeWidth:
      Math.max(
        0,
        Number(
          settings.bottomStrokeWidth ??
          settings.sideStrokeWidth
        ) || 0
      ),
    /*
     * Retained only for backwards-compatible loading of older projects.
     * Rendering is orthographic regardless of this legacy value.
     */
    perspective: 0,
    committed:
      settings.committed === true
  };
}

function threeDSourceElement(repeat) {
  const data =
    threeDSourceData(repeat);

  return data
    ? createElementFromProject(
        data,
        false
      )
    : null;
}

function threeDRotatePoint(point, settings) {
  const rx =
    settings.rotateX *
    Math.PI / 180;
  const ry =
    settings.rotateY *
    Math.PI / 180;
  const rz =
    settings.rotateZ *
    Math.PI / 180;

  let x = point.x;
  let y = point.y;
  let z = point.z;

  const y1 =
    y * Math.cos(rx) -
    z * Math.sin(rx);
  const z1 =
    y * Math.sin(rx) +
    z * Math.cos(rx);
  y = y1;
  z = z1;

  const x2 =
    x * Math.cos(ry) +
    z * Math.sin(ry);
  const z2 =
    -x * Math.sin(ry) +
    z * Math.cos(ry);
  x = x2;
  z = z2;

  const x3 =
    x * Math.cos(rz) -
    y * Math.sin(rz);
  const y3 =
    x * Math.sin(rz) +
    y * Math.cos(rz);

  return {
    x:
      x3 + settings.moveX,
    y:
      y3 + settings.moveY,
    z:
      z + settings.moveZ
  };
}

function threeDProjectPoint(point) {
  /*
   * Orthographic projection: no near/far scaling.
   * This keeps the object visually stable while orbiting and feels
   * much closer to a vector-editor 3D preview than a camera lens.
   */
  return {
    x: point.x,
    y: point.y
  };
}

function threeDBezierSegmentSampleCount(
  a,
  b
) {
  const chord =
    Math.hypot(
      b.x - a.x,
      b.y - a.y
    );

  const controlLength =
    Math.hypot(
      a.outX - a.x,
      a.outY - a.y
    ) +
    Math.hypot(
      b.inX - a.outX,
      b.inY - a.outY
    ) +
    Math.hypot(
      b.x - b.inX,
      b.y - b.inY
    );

  const curvature =
    Math.max(
      0,
      controlLength -
      chord
    );

  /*
   * Straight/corner segments stay inexpensive, while longer or more
   * strongly curved cubic segments receive enough samples to keep the
   * extruded silhouette visually smooth.
   */
  return Math.max(
    4,
    Math.min(
      32,
      Math.ceil(
        chord / 18 +
        curvature / 10
      )
    )
  );
}

function threeDSampleBezierAnchors(
  anchors,
  closed
) {
  if (
    !Array.isArray(anchors) ||
    anchors.length < 2
  ) {
    return [];
  }

  const usable =
    anchors.map(
      anchor => ({
        x:
          Number(anchor.x),
        y:
          Number(anchor.y),
        inX:
          Number.isFinite(
            Number(anchor.inX)
          )
            ? Number(anchor.inX)
            : Number(anchor.x),
        inY:
          Number.isFinite(
            Number(anchor.inY)
          )
            ? Number(anchor.inY)
            : Number(anchor.y),
        outX:
          Number.isFinite(
            Number(anchor.outX)
          )
            ? Number(anchor.outX)
            : Number(anchor.x),
        outY:
          Number.isFinite(
            Number(anchor.outY)
          )
            ? Number(anchor.outY)
            : Number(anchor.y)
      })
    )
    .filter(
      anchor =>
        Number.isFinite(anchor.x) &&
        Number.isFinite(anchor.y)
    );

  if (usable.length < 2) {
    return [];
  }

  /*
   * Serialized editor paths parsed back from d may contain a duplicate
   * final anchor at the first anchor position. Keep it because its in
   * handle carries the true closing cubic control, but don't add a second
   * artificial closing segment afterward.
   */
  const first =
    usable[0];

  const last =
    usable[
      usable.length - 1
    ];

  const explicitClosedDuplicate =
    Math.hypot(
      last.x - first.x,
      last.y - first.y
    ) < 1e-6;

  const points = [
    {
      x: first.x,
      y: first.y
    }
  ];

  const appendSegment =
    (a, b) => {
      const count =
        threeDBezierSegmentSampleCount(
          a,
          b
        );

      for (
        let step = 1;
        step <= count;
        step += 1
      ) {
        const point =
          cubicPointAt(
            a,
            b,
            step / count
          );

        points.push(
          point
        );
      }
    };

  for (
    let i = 0;
    i <
      usable.length - 1;
    i += 1
  ) {
    appendSegment(
      usable[i],
      usable[i + 1]
    );
  }

  if (
    closed &&
    !explicitClosedDuplicate
  ) {
    appendSegment(
      usable[
        usable.length - 1
      ],
      usable[0]
    );
  }

  /*
   * threeDFacePath closes the polygon itself. Remove an explicit repeated
   * final point so the wall generator doesn't create a zero-length face.
   */
  if (
    points.length > 2 &&
    Math.hypot(
      points[
        points.length - 1
      ].x -
        points[0].x,
      points[
        points.length - 1
      ].y -
        points[0].y
    ) < 1e-6
  ) {
    points.pop();
  }

  return points;
}

function threeDNativeShapeLocalPoints(
  source
) {
  if (!source) return [];

  const tag =
    source.tagName?.toLowerCase();

  if (tag === "path") {
    normalizePathForEditing(
      source
    );

    if (
      Array.isArray(source._anchors) &&
      source._anchors.length >= 2
    ) {
      return threeDSampleBezierAnchors(
        source._anchors,
        source.dataset.closed ===
          "true" ||
        source
          .getAttribute("d")
          ?.trim()
          .toLowerCase()
          .endsWith("z")
      );
    }

    return [];
  }

  if (
    tag === "rect"
  ) {
    const x =
      Number(
        source.getAttribute("x")
      ) || 0;

    const y =
      Number(
        source.getAttribute("y")
      ) || 0;

    const width =
      Number(
        source.getAttribute("width")
      ) || 0;

    const height =
      Number(
        source.getAttribute("height")
      ) || 0;

    return [
      { x, y },
      {
        x: x + width,
        y
      },
      {
        x: x + width,
        y: y + height
      },
      {
        x,
        y: y + height
      }
    ];
  }

  if (
    tag === "circle" ||
    tag === "ellipse"
  ) {
    const cx =
      Number(
        source.getAttribute("cx")
      ) || 0;

    const cy =
      Number(
        source.getAttribute("cy")
      ) || 0;

    const rx =
      tag === "circle"
        ? (
            Number(
              source.getAttribute("r")
            ) || 0
          )
        : (
            Number(
              source.getAttribute("rx")
            ) || 0
          );

    const ry =
      tag === "circle"
        ? rx
        : (
            Number(
              source.getAttribute("ry")
            ) || 0
          );

    const segments =
      40;

    return Array.from(
      {
        length:
          segments
      },
      (_, index) => {
        const angle =
          index /
          segments *
          Math.PI *
          2;

        return {
          x:
            cx +
            Math.cos(angle) *
            rx,
          y:
            cy +
            Math.sin(angle) *
            ry
        };
      }
    );
  }

  if (
    tag === "polygon"
  ) {
    const raw =
      source.getAttribute(
        "points"
      ) || "";

    return raw
      .trim()
      .split(/\s+/)
      .map(
        pair =>
          pair
            .split(",")
            .map(Number)
      )
      .filter(
        pair =>
          pair.length >= 2 &&
          pair.every(
            Number.isFinite
          )
      )
      .map(
        ([x, y]) => ({
          x,
          y
        })
      );
  }

  /*
   * Fallback for other native closed primitives in this editor:
   * use their editable bounds without requiring conversion to path.
   */
  const box =
    editableLocalBounds(
      source
    );

  if (
    !Number.isFinite(box.x) ||
    !Number.isFinite(box.y) ||
    box.width <= 0 ||
    box.height <= 0
  ) {
    return [];
  }

  return [
    {
      x: box.x,
      y: box.y
    },
    {
      x:
        box.x +
        box.width,
      y:
        box.y
    },
    {
      x:
        box.x +
        box.width,
      y:
        box.y +
        box.height
    },
    {
      x:
        box.x,
      y:
        box.y +
        box.height
    }
  ];
}

function threeDSourceCanvasPoints(
  source
) {
  return threeDNativeShapeLocalPoints(
    source
  ).map(
    point =>
      canvasPointFromLocal(
        source,
        point.x,
        point.y
      )
  );
}

function threeDFacePath(points) {
  if (!points.length) return "";

  return (
    `M ${points[0].x} ${points[0].y} ` +
    points
      .slice(1)
      .map(
        p => `L ${p.x} ${p.y}`
      )
      .join(" ") +
    " Z"
  );
}

function renderThreeDExtrude(repeat) {
  if (!isThreeDExtrude(repeat)) return;

  const settings =
    normalizeThreeDSettings(
      threeDSettings(repeat) || {}
    );

  const source =
    threeDSourceElement(repeat);

  if (!source) return;

  /*
   * Convert the source geometry into page/canvas coordinates first.
   * This includes the native shape's own translate/rotate/scale and means
   * rectangles, ellipses, polygons, stars and paths all enter the 3D model
   * in the same coordinate system.
   */
  const points =
    threeDSourceCanvasPoints(
      source
    );

  if (points.length < 3) return;

  const sourceBox =
    editableLocalBounds(
      source
    );

  const sourceCenterCanvas =
    canvasPointFromLocal(
      source,
      sourceBox.x +
        sourceBox.width / 2,
      sourceBox.y +
        sourceBox.height / 2
    );

  /*
   * pivotX/pivotY are written once when the live 3D effect is created.
   * They are not recalculated from rotated/projected geometry, so the
   * pivot remains locked to one page position while the solid orbits it.
   */
  const pivot = {
    x:
      settings.pivotX ??
      sourceCenterCanvas.x,
    y:
      settings.pivotY ??
      sourceCenterCanvas.y
  };

  const volumeCenterZ =
    settings.depth / 2;

  const toModel =
    (p, z) => ({
      x:
        p.x -
        pivot.x,
      y:
        p.y -
        pivot.y,
      z:
        z -
        volumeCenterZ
    });

  const project =
    p => {
      /*
       * 3D move is applied after rotation. Orbiting changes orientation,
       * but cannot change the pivot itself.
       */
      const rotationOnlySettings = {
        ...settings,
        moveX: 0,
        moveY: 0,
        moveZ: 0
      };

      const rotated =
        threeDRotatePoint(
          p,
          rotationOnlySettings
        );

      const projected =
        threeDProjectPoint(
          rotated
        );

      return {
        x:
          pivot.x +
          settings.moveX +
          projected.x,
        y:
          pivot.y +
          settings.moveY +
          projected.y
      };
    };

  const front =
    points.map(
      p =>
        project(
          toModel(
            p,
            0
          )
        )
    );

  const back =
    points.map(
      p =>
        project(
          toModel(
            p,
            settings.depth
          )
        )
    );

  repeat.replaceChildren();

  /*
   * Resolve face appearance through the six-face style system.
   * This is intentionally shared with the face picker/readback path,
   * so Front / Back / Left / Right / Top / Bottom all render from
   * exactly the same stored keys that the existing Fill/Stroke UI edits.
   */
  const faceStyle =
    type =>
      threeDFaceStyleForType(
        repeat,
        type
      );

  /*
   * Painter's algorithm:
   * calculate the average rotated Z value for every polygonal face,
   * then paint farthest faces first and nearest faces last.
   *
   * Because the preview is orthographic, this is enough to keep rear
   * faces from painting over geometry that is physically in front.
   */
  const rotateForDepth =
    point =>
      threeDRotatePoint(
        point,
        {
          ...settings,
          moveX: 0,
          moveY: 0,
          moveZ: 0
        }
      );

  const averageDepth =
    modelPoints =>
      modelPoints.reduce(
        (sum, point) =>
          sum +
          rotateForDepth(
            point
          ).z,
        0
      ) /
      Math.max(
        1,
        modelPoints.length
      );

  const frontModel =
    points.map(
      point =>
        toModel(
          point,
          0
        )
    );

  const backModel =
    points.map(
      point =>
        toModel(
          point,
          settings.depth
        )
    );

  const faces = [];

  for (
    let i = 0;
    i < points.length;
    i += 1
  ) {
    const next =
      (i + 1) %
      points.length;

    const quad = [
      front[i],
      front[next],
      back[next],
      back[i]
    ];

    const quadModel = [
      frontModel[i],
      frontModel[next],
      backModel[next],
      backModel[i]
    ];

    const edgeDx =
      points[next].x -
      points[i].x;

    const edgeDy =
      points[next].y -
      points[i].y;

    let sideType;

    if (
      Math.abs(edgeDx) >=
      Math.abs(edgeDy)
    ) {
      /*
       * Horizontal source edge:
       * upper edge = top, lower edge = bottom.
       */
      sideType =
        (
          points[i].y +
          points[next].y
        ) / 2 <=
        pivot.y
          ? "top"
          : "bottom";
    } else {
      /*
       * Vertical source edge:
       * left edge = left, right edge = right.
       */
      sideType =
        (
          points[i].x +
          points[next].x
        ) / 2 <=
        pivot.x
          ? "left"
          : "right";
    }

    faces.push({
      type:
        sideType,
      points:
        quad,
      modelPoints:
        quadModel,
      depthKey:
        averageDepth(
          quadModel
        ),
      faceIndex:
        i
    });
  }

  faces.push({
    type:
      "back",
    points:
      back,
    modelPoints:
      backModel,
    depthKey:
      averageDepth(
        backModel
      ),
    faceIndex:
      -2
  });

  faces.push({
    type:
      "front",
    points:
      front,
    modelPoints:
      frontModel,
    depthKey:
      averageDepth(
        frontModel
      ),
    faceIndex:
      -1
  });

  /*
   * In this coordinate convention, larger rotated Z values are farther
   * away from the viewer. Paint them first so smaller/nearer Z faces sit
   * visually on top.
   */
  faces
    .sort(
      (a, b) =>
        b.depthKey -
        a.depthKey
    )
    .forEach(
      face => {
      const style =
        faceStyle(
          face.type
        );

      const node =
        svgEl(
          "path",
          {
            d:
              threeDFacePath(
                face.points
              ),
            fill:
              style.fill,
            stroke:
              style.stroke,
            "stroke-width":
              style.strokeWidth,
            class:
              `three-d-face three-d-face-${face.type}`,
            "data-three-d-face":
              face.type,
            "data-three-d-face-index":
              String(
                face.faceIndex
              ),
            "data-three-d-depth":
              String(
                face.depthKey
              ),
            "data-three-d-orbit-surface":
              "true",
            "pointer-events":
              threeDPanelRequested
                ? "all"
                : "visiblePainted"
          }
        );

      node.dataset.groupChild =
        "true";

      if (
        threeDPanelRequested &&
        threeDSelectedFace ===
          face.type
      ) {
        node.classList.add(
          "three-d-face-selected"
        );
      }

      repeat.appendChild(
        node
      );
    }
  );

  repeat.dataset.threeDSettings =
    JSON.stringify(
      settings
    );

  applyObjectTransform(
    repeat
  );
}

function createThreeDExtrudeFromSelected() {
  const items =
    topLevelSelectedItems();

  if (items.length !== 1) {
    toolStatus.textContent =
      "Select one closed vector shape";
    return null;
  }

  const source =
    items[0];

  if (
    isRasterImageElement(source) ||
    isThreeDExtrude(source)
  ) {
    toolStatus.textContent =
      "3D Extrude supports one closed vector shape";
    return null;
  }

  const sourceTag =
    source.tagName?.toLowerCase();

  if (
    sourceTag === "line" ||
    sourceTag === "polyline"
  ) {
    toolStatus.textContent =
      "3D Extrude needs a closed shape";
    return null;
  }

  if (
    sourceTag === "path"
  ) {
    normalizePathForEditing(
      source
    );

    if (
      source.dataset.closed !==
        "true" &&
      !source
        .getAttribute("d")
        ?.trim()
        .toLowerCase()
        .endsWith("z")
    ) {
      toolStatus.textContent =
        "3D Extrude needs a closed path";
      return null;
    }
  }

  if (
    threeDNativeShapeLocalPoints(
      source
    ).length < 3
  ) {
    toolStatus.textContent =
      "This object cannot be extruded as a closed shape";
    return null;
  }

  const repeat =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  objectCounter += 1;

  repeat.dataset.object =
    "true";
  repeat.dataset.group =
    "true";
  repeat.dataset.threeDExtrude =
    "true";
  repeat.dataset.name =
    `3D Extrude ${objectCounter}`;
  repeat.dataset.tx =
    "0";
  repeat.dataset.ty =
    "0";
  repeat.dataset.rotation =
    "0";
  repeat.dataset.scaleX =
    "1";
  repeat.dataset.scaleY =
    "1";
  repeat.dataset.hidden =
    "false";
  repeat.dataset.locked =
    "false";

  repeat.dataset.threeDSource =
    JSON.stringify(
      serializeElementForProject(
        source
      )
    );

  const sourceBounds =
    editableLocalBounds(
      source
    );

  const fixedPivot =
    canvasPointFromLocal(
      source,
      sourceBounds.x +
        sourceBounds.width / 2,
      sourceBounds.y +
        sourceBounds.height / 2
    );

  repeat.dataset.threeDSettings =
    JSON.stringify(
      normalizeThreeDSettings({
        depth:
          threeDDepth.value,
        rotateX:
          threeDRotateX.value,
        rotateY:
          threeDRotateY.value,
        rotateZ:
          threeDRotateZ.value,
        moveX:
          threeDMoveX.value,
        moveY:
          threeDMoveY.value,
        moveZ:
          threeDMoveZ.value,
        pivotX:
          fixedPivot.x,
        pivotY:
          fixedPivot.y,
        frontFill:
          source.getAttribute("fill") ||
          fill.value ||
          "#7c3aed",
        frontStroke:
          source.getAttribute("stroke") ||
          stroke.value ||
          "#000000",
        frontStrokeWidth:
          source.getAttribute("stroke-width") ||
          strokeWidth.value ||
          1,
        backFill:
          null,
        backStroke:
          source.getAttribute("stroke") ||
          stroke.value ||
          "#000000",
        backStrokeWidth:
          source.getAttribute("stroke-width") ||
          strokeWidth.value ||
          1,
        leftFill:
          null,
        leftStroke:
          source.getAttribute("stroke") ||
          stroke.value ||
          "#000000",
        leftStrokeWidth:
          source.getAttribute("stroke-width") ||
          strokeWidth.value ||
          1,
        rightFill:
          null,
        rightStroke:
          source.getAttribute("stroke") ||
          stroke.value ||
          "#000000",
        rightStrokeWidth:
          source.getAttribute("stroke-width") ||
          strokeWidth.value ||
          1,
        topFill:
          null,
        topStroke:
          source.getAttribute("stroke") ||
          stroke.value ||
          "#000000",
        topStrokeWidth:
          source.getAttribute("stroke-width") ||
          strokeWidth.value ||
          1,
        bottomFill:
          null,
        bottomStroke:
          source.getAttribute("stroke") ||
          stroke.value ||
          "#000000",
        bottomStrokeWidth:
          source.getAttribute("stroke-width") ||
          strokeWidth.value ||
          1,
        committed:
          false
      })
    );

  art.insertBefore(
    repeat,
    source.nextSibling
  );

  source.remove();

  threeDPanelRequested =
    true;

  threeDSelectedFace =
    "front";

  renderThreeDExtrude(
    repeat
  );

  syncAppearanceControlsToThreeDFace(
    repeat,
    threeDSelectedFace
  );

  setSelection(
    [repeat],
    repeat
  );

  syncThreeDPanel();
  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "3D Extrude Created",
    detail:
      `${threeDDepth.value}px depth`
  });

  toolStatus.textContent =
    "3D Extrude: live preview active";

  return repeat;
}


function threeDHexToRgb(
  color
) {
  const match =
    /^#([0-9a-f]{6})$/i.exec(
      color || ""
    );

  if (!match) return null;

  const value =
    Number.parseInt(
      match[1],
      16
    );

  return {
    r:
      (value >> 16) & 255,
    g:
      (value >> 8) & 255,
    b:
      value & 255
  };
}

function threeDRgbToHex(
  rgb
) {
  const part =
    value =>
      Math.max(
        0,
        Math.min(
          255,
          Math.round(value)
        )
      )
        .toString(16)
        .padStart(
          2,
          "0"
        );

  return (
    "#" +
    part(rgb.r) +
    part(rgb.g) +
    part(rgb.b)
  );
}

function threeDShadeColor(
  color,
  factor
) {
  const rgb =
    threeDHexToRgb(
      color
    );

  if (!rgb) {
    return color;
  }

  return threeDRgbToHex({
    r:
      rgb.r * factor,
    g:
      rgb.g * factor,
    b:
      rgb.b * factor
  });
}

function threeDDefaultFaceShade(
  faceType,
  baseFill
) {
  const factors = {
    front: 1,
    back: 0.58,
    left: 0.72,
    right: 0.86,
    top: 1.12,
    bottom: 0.64
  };

  return threeDShadeColor(
    baseFill,
    factors[faceType] ?? 0.82
  );
}

function threeDFaceStyleForType(
  repeat,
  faceType
) {
  const settings =
    normalizeThreeDSettings(
      threeDSettings(repeat) || {}
    );

  const source =
    threeDSourceElement(
      repeat
    );

  const baseFill =
    source?.getAttribute("fill") ||
    fill?.value ||
    "#7c3aed";

  const baseStroke =
    source?.getAttribute("stroke") ||
    stroke?.value ||
    "#000000";

  const prefix =
    [
      "front",
      "back",
      "left",
      "right",
      "top",
      "bottom"
    ].includes(faceType)
      ? faceType
      : "front";

  return {
    fill:
      settings[
        `${prefix}Fill`
      ] ||
      threeDDefaultFaceShade(
        prefix,
        baseFill
      ),
    stroke:
      settings[
        `${prefix}Stroke`
      ] ||
      baseStroke,
    strokeWidth:
      settings[
        `${prefix}StrokeWidth`
      ]
  };
}


function threeDNearestFaceAtClientPoint(
  clientX,
  clientY,
  repeat
) {
  if (!repeat) return null;

  const faces =
    [
      ...repeat.querySelectorAll(
        "[data-three-d-face]"
      )
    ];

  const hits =
    document.elementsFromPoint(
      clientX,
      clientY
    );

  const hitSet =
    new Set(
      hits
    );

  const candidates =
    faces.filter(
      face =>
        hitSet.has(face)
    );

  if (!candidates.length) {
    return null;
  }

  /*
   * Smaller rotated Z is nearer the camera in this renderer.
   * Pick nearest depth among all overlapping rendered faces.
   */
  candidates.sort(
    (a, b) =>
      Number(
        a.dataset.threeDDepth
      ) -
      Number(
        b.dataset.threeDDepth
      )
  );

  return candidates[0];
}

function syncAppearanceControlsToThreeDFace(
  repeat,
  faceType
) {
  if (
    !repeat ||
    !faceType
  ) {
    return;
  }

  const style =
    threeDFaceStyleForType(
      repeat,
      faceType
    );

  if (
    style.fill &&
    /^#[0-9a-f]{6}$/i.test(
      style.fill
    )
  ) {
    fill.value =
      style.fill;

    topFill.value =
      style.fill;

    fillType.value =
      "solid";
  }

  if (
    style.stroke &&
    /^#[0-9a-f]{6}$/i.test(
      style.stroke
    )
  ) {
    stroke.value =
      style.stroke;

    topStroke.value =
      style.stroke;
  }

  const width =
    Math.max(
      0,
      Number(
        style.strokeWidth
      ) || 0
    );

  strokeWidth.value =
    String(width);

  topStrokeWidth.value =
    String(width);

  strokeWidthNumber.value =
    String(width);

  strokeValue.textContent =
    `${width} px`;

  updateAdvancedStrokeLabels();
}


function applyAppearanceControlToThreeDFace(
  repeat,
  faceType,
  source
) {
  if (
    !repeat ||
    ![
      "front",
      "back",
      "left",
      "right",
      "top",
      "bottom"
    ].includes(faceType)
  ) {
    return false;
  }

  const settings =
    normalizeThreeDSettings(
      threeDSettings(repeat) || {}
    );

  let changed =
    false;

  if (
    source === fill ||
    source === topFill
  ) {
    settings[
      `${faceType}Fill`
    ] =
      fill.value;

    changed =
      true;
  }

  if (
    source === stroke ||
    source === topStroke
  ) {
    settings[
      `${faceType}Stroke`
    ] =
      stroke.value;

    changed =
      true;
  }

  if (
    source === strokeWidth ||
    source === topStrokeWidth
  ) {
    settings[
      `${faceType}StrokeWidth`
    ] =
      Math.max(
        0,
        Number(
          strokeWidth.value
        ) || 0
      );

    changed =
      true;
  }

  if (!changed) {
    return false;
  }

  repeat.dataset.threeDSettings =
    JSON.stringify(
      settings
    );

  renderThreeDExtrude(
    repeat
  );

  syncAppearanceControlsToThreeDFace(
    repeat,
    faceType
  );

  toolStatus.textContent =
    `3D ${faceType} face appearance updated`;

  drawSelection();
  renderLayers();
  scheduleAutosave();

  return true;
}


function currentThreeDSettings() {
  const repeat =
    selectedThreeDExtrude();

  const previous =
    repeat
      ? normalizeThreeDSettings(
          threeDSettings(repeat) || {}
        )
      : normalizeThreeDSettings();

  return normalizeThreeDSettings({
    depth:
      threeDDepth.value,
    rotateX:
      threeDRotateX.value,
    rotateY:
      threeDRotateY.value,
    rotateZ:
      threeDRotateZ.value,
    moveX:
      threeDMoveX.value,
    moveY:
      threeDMoveY.value,
    moveZ:
      threeDMoveZ.value,
    pivotX:
      previous.pivotX,
    pivotY:
      previous.pivotY,
    frontFill:
      previous.frontFill,
    frontStroke:
      previous.frontStroke,
    frontStrokeWidth:
      previous.frontStrokeWidth,
    backFill:
      previous.backFill,
    backStroke:
      previous.backStroke,
    backStrokeWidth:
      previous.backStrokeWidth,
    leftFill:
      previous.leftFill,
    leftStroke:
      previous.leftStroke,
    leftStrokeWidth:
      previous.leftStrokeWidth,
    rightFill:
      previous.rightFill,
    rightStroke:
      previous.rightStroke,
    rightStrokeWidth:
      previous.rightStrokeWidth,
    topFill:
      previous.topFill,
    topStroke:
      previous.topStroke,
    topStrokeWidth:
      previous.topStrokeWidth,
    bottomFill:
      previous.bottomFill,
    bottomStroke:
      previous.bottomStroke,
    bottomStrokeWidth:
      previous.bottomStrokeWidth,
    committed:
      previous.committed
  });
}

function updateSelectedThreeDLive(record = false) {
  const repeat =
    selectedThreeDExtrude();

  if (!repeat) return;

  const settings =
    currentThreeDSettings();

  repeat.dataset.threeDSettings =
    JSON.stringify(
      settings
    );

  renderThreeDExtrude(
    repeat
  );

  drawSelection();
  renderLayers();

  if (record) {
    recordHistory({
      label:
        "3D Extrude Updated",
      detail:
        `${Math.round(settings.depth)}px depth`
    });
  } else {
    scheduleAutosave();
  }
}

function commitSelectedThreeDExtrude() {
  threeDOrbitDrag =
    null;
  threeDSelectedFace =
    null;

  const repeat =
    selectedThreeDExtrude();

  if (!repeat) return false;

  const settings =
    normalizeThreeDSettings(
      threeDSettings(repeat) || {}
    );

  settings.committed =
    true;

  repeat.dataset.threeDSettings =
    JSON.stringify(
      settings
    );

  threeDPanelRequested =
    false;

  threeDPanel.hidden =
    true;

  document
    .querySelectorAll(
      ".three-d-tool"
    )
    .forEach(
      button =>
        button.classList.remove(
          "active"
        )
    );

  drawSelection();
  renderLayers();

  recordHistory({
    label:
      "3D Extrude Committed",
    detail:
      `${Math.round(settings.depth)}px depth`
  });

  scheduleAutosave();

  toolStatus.textContent =
    "3D Extrude committed";

  return true;
}

function expandThreeDExtrudeToPaths(
  repeat = selectedThreeDExtrude()
) {
  if (!repeat) return false;

  const children =
    [...repeat.children];

  if (!children.length) return false;

  const parent =
    repeat.parentNode;

  const repeatTranslation =
    getTranslation(
      repeat
    );

  const created =
    [];

  children.forEach(
    child => {
      const clone =
        child.cloneNode(
          true
        );

      clone.dataset.object =
        "true";

      delete clone.dataset
        .groupChild;

      const translation =
        getTranslation(
          clone
        );

      clone.dataset.tx =
        String(
          translation.x +
          repeatTranslation.x
        );

      clone.dataset.ty =
        String(
          translation.y +
          repeatTranslation.y
        );

      applyObjectTransform(
        clone
      );

      parent.insertBefore(
        clone,
        repeat
      );

      created.push(
        clone
      );
    }
  );

  repeat.remove();

  threeDPanelRequested =
    false;
  threeDSelectedFace =
    null;

  threeDPanel.hidden =
    true;

  setSelection(
    created,
    created[
      created.length - 1
    ] || null
  );

  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "3D Extrude Expanded",
    detail:
      `${created.length} vector faces`
  });

  return true;
}

function positionThreeDPanel() {
  if (
    threeDPanel.hidden
  ) {
    return;
  }

  if (
    threeDPanelManualPosition
  ) {
    threeDPanel.style.left =
      `${threeDPanelManualPosition.left}px`;

    threeDPanel.style.top =
      `${threeDPanelManualPosition.top}px`;

    return;
  }

  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    threeDPanel.getBoundingClientRect();

  threeDPanel.style.left =
    `${Math.max(
      8,
      (
        stageRect.width -
        panelRect.width
      ) / 2
    )}px`;

  threeDPanel.style.top =
    "12px";
}

function syncThreeDPanel() {
  const repeat =
    selectedThreeDExtrude();

  const editing =
    Boolean(
      repeat &&
      threeDPanelRequested
    );

  document
    .querySelectorAll(
      ".three-d-tool"
    )
    .forEach(
      button =>
        button.classList.toggle(
          "active",
          editing
        )
    );

  threeDPanel.hidden =
    !editing;

  if (!repeat) return;

  const settings =
    normalizeThreeDSettings(
      threeDSettings(repeat) || {}
    );

  threeDDepth.value =
    settings.depth;
  threeDRotateX.value =
    settings.rotateX;
  threeDRotateY.value =
    settings.rotateY;
  threeDRotateZ.value =
    settings.rotateZ;
  threeDMoveX.value =
    settings.moveX;
  threeDMoveY.value =
    settings.moveY;
  threeDMoveZ.value =
    settings.moveZ;

  requestAnimationFrame(
    positionThreeDPanel
  );
}

function beginThreeDPanelDrag(event) {
  if (event.button !== 0) return;

  const rect =
    threeDPanel.getBoundingClientRect();

  const stageRect =
    stage.getBoundingClientRect();

  threeDPanelDrag = {
    pointerId:
      event.pointerId,
    offsetX:
      event.clientX -
      rect.left,
    offsetY:
      event.clientY -
      rect.top,
    stageLeft:
      stageRect.left,
    stageTop:
      stageRect.top
  };

  threeDPanel.setPointerCapture(
    event.pointerId
  );

  event.preventDefault();
}

function updateThreeDPanelDrag(event) {
  if (
    !threeDPanelDrag ||
    threeDPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  threeDPanelManualPosition = {
    left:
      Math.max(
        8,
        event.clientX -
          threeDPanelDrag.stageLeft -
          threeDPanelDrag.offsetX
      ),
    top:
      Math.max(
        8,
        event.clientY -
          threeDPanelDrag.stageTop -
          threeDPanelDrag.offsetY
      )
  };

  positionThreeDPanel();
}

function endThreeDPanelDrag(event) {
  if (
    !threeDPanelDrag ||
    threeDPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  if (
    threeDPanel.hasPointerCapture(
      event.pointerId
    )
  ) {
    threeDPanel.releasePointerCapture(
      event.pointerId
    );
  }

  threeDPanelDrag =
    null;
}

[
  threeDDepth,
  threeDRotateX,
  threeDRotateY,
  threeDRotateZ,
  threeDMoveX,
  threeDMoveY,
  threeDMoveZ
].forEach(
  control => {
    control.addEventListener(
      "input",
      () =>
        updateSelectedThreeDLive(
          false
        )
    );

    control.addEventListener(
      "change",
      () =>
        updateSelectedThreeDLive(
          true
        )
    );
  }
);

doneThreeDPanelButton
  .addEventListener(
    "click",
    () => {
      commitSelectedThreeDExtrude();
    }
  );

expandThreeDPanelButton
  .addEventListener(
    "click",
    () => {
      expandThreeDExtrudeToPaths();
    }
  );

closeThreeDPanelButton
  .addEventListener(
    "click",
    () => {
      threeDOrbitDrag =
        null;
      threeDSelectedFace =
        null;

      threeDPanelRequested =
        false;

      threeDPanel.hidden =
        true;

      syncThreeDPanel();
      drawSelection();
    }
  );

threeDPanel.addEventListener(
  "pointerdown",
  event => {
    if (
      event.target.closest(
        "[data-three-d-panel-drag='true']"
      ) &&
      !event.target.closest(
        "button, input, select"
      )
    ) {
      beginThreeDPanelDrag(
        event
      );
    }
  }
);

threeDPanel.addEventListener(
  "pointermove",
  updateThreeDPanelDrag
);

threeDPanel.addEventListener(
  "pointerup",
  endThreeDPanelDrag
);

threeDPanel.addEventListener(
  "pointercancel",
  endThreeDPanelDrag
);


function isPathRepeat(element) {
  return Boolean(
    element &&
    element.dataset.pathRepeat === "true"
  );
}

function pathRepeatSettings(element) {
  if (!isPathRepeat(element)) return null;
  try {
    return JSON.parse(
      element.dataset.pathRepeatSettings || "{}"
    );
  } catch {
    return null;
  }
}

function pathRepeatSourceData(element) {
  if (!isPathRepeat(element)) return null;
  try {
    return JSON.parse(
      element.dataset.pathRepeatSource || "null"
    );
  } catch {
    return null;
  }
}

function pathRepeatGuideData(element) {
  if (!isPathRepeat(element)) return null;
  try {
    return JSON.parse(
      element.dataset.pathRepeatGuide || "null"
    );
  } catch {
    return null;
  }
}

function normalizePathRepeatSettings(settings = {}) {
  const start = Math.max(
    0,
    Math.min(
      100,
      Number(settings.start) || 0
    )
  );

  const end = Math.max(
    start,
    Math.min(
      100,
      Number(settings.end) || 100
    )
  );

  return {
    count: Math.max(
      2,
      Math.min(
        300,
        Math.round(
          Number(settings.count) || 8
        )
      )
    ),
    start,
    end,
    orientation:
      settings.orientation === "page-up"
        ? "page-up"
        : "tangent",
    rotation: Math.max(
      -360,
      Math.min(
        360,
        Number(settings.rotation) || 0
      )
    ),
    scaleStep: Math.max(
      -90,
      Math.min(
        300,
        Number(settings.scaleStep) || 0
      )
    ),
    committed:
      settings.committed === true
  };
}

function selectedPathRepeat() {
  return (
    selectedItems.length === 1 &&
    isPathRepeat(selectedItems[0])
  )
    ? selectedItems[0]
    : null;
}

function pathRepeatSourceElement(repeat) {
  const data = pathRepeatSourceData(repeat);
  return data
    ? createElementFromProject(data, false)
    : null;
}

function pathRepeatGuideElement(repeat) {
  const data = pathRepeatGuideData(repeat);
  return data
    ? createElementFromProject(data, false)
    : null;
}

function pathRepeatGuideCandidate(element) {
  return Boolean(
    element &&
    (
      element.tagName === "path" ||
      element.tagName === "line"
    )
  );
}

function preparePathRepeatChild(child, index) {
  child.removeAttribute("data-object");
  child.dataset.groupChild = "true";
  child.dataset.pathRepeatChild = "true";
  child.dataset.pathRepeatIndex = String(index);

  child
    .querySelectorAll("[data-object]")
    .forEach(node => {
      node.removeAttribute("data-object");
      node.dataset.groupChild = "true";
    });
}

function svgGeometryLength(element) {
  if (element?.tagName === "line") {
    return Math.hypot(
      Number(element.getAttribute("x2")) -
        Number(element.getAttribute("x1")),
      Number(element.getAttribute("y2")) -
        Number(element.getAttribute("y1"))
    );
  }

  return typeof element?.getTotalLength === "function"
    ? element.getTotalLength()
    : 0;
}

function svgGeometryPointAtLength(
  element,
  distance
) {
  if (element?.tagName === "line") {
    const x1 = Number(element.getAttribute("x1"));
    const y1 = Number(element.getAttribute("y1"));
    const x2 = Number(element.getAttribute("x2"));
    const y2 = Number(element.getAttribute("y2"));
    const total = Math.max(
      1e-9,
      Math.hypot(
        x2 - x1,
        y2 - y1
      )
    );
    const t = Math.max(
      0,
      Math.min(
        1,
        distance / total
      )
    );

    return {
      x: x1 + (x2 - x1) * t,
      y: y1 + (y2 - y1) * t
    };
  }

  const point =
    element.getPointAtLength(distance);

  return {
    x: point.x,
    y: point.y
  };
}

function renderPathRepeat(repeat) {
  if (!isPathRepeat(repeat)) return;

  const settings =
    normalizePathRepeatSettings(
      pathRepeatSettings(repeat) || {}
    );

  const source =
    pathRepeatSourceElement(repeat);

  const guide =
    pathRepeatGuideElement(repeat);

  if (!source || !guide) return;

  repeat.replaceChildren();

  guide.removeAttribute("data-object");
  guide.dataset.groupChild = "true";
  guide.dataset.pathRepeatGuideChild = "true";
  guide.setAttribute("opacity", "0");
  guide.setAttribute(
    "pointer-events",
    "none"
  );

  repeat.appendChild(guide);

  const length =
    svgGeometryLength(guide);

  if (length <= 1e-9) return;

  const sourceBox =
    editableLocalBounds(source);

  const sourceCenter =
    canvasPointFromLocal(
      source,
      sourceBox.x + sourceBox.width / 2,
      sourceBox.y + sourceBox.height / 2
    );

  const baseRotation =
    getRotation(source);

  const baseScale =
    getObjectScale(source);

  const startDistance =
    length * settings.start / 100;

  const endDistance =
    length * settings.end / 100;

  const span =
    Math.max(
      0,
      endDistance - startDistance
    );

  for (
    let index = 0;
    index < settings.count;
    index += 1
  ) {
    const clone =
      pathRepeatSourceElement(repeat);

    if (!clone) continue;

    preparePathRepeatChild(
      clone,
      index
    );

    const progress =
      index /
      Math.max(
        1,
        settings.count - 1
      );

    const distance =
      startDistance +
      span * progress;

    const localPoint =
      svgGeometryPointAtLength(
        guide,
        distance
      );

    const target =
      canvasPointFromLocal(
        guide,
        localPoint.x,
        localPoint.y
      );

    let rotation =
      baseRotation +
      settings.rotation;

    if (
      settings.orientation === "tangent"
    ) {
      const epsilon =
        Math.max(
          0.5,
          Math.min(
            4,
            length / 500
          )
        );

      const before =
        svgGeometryPointAtLength(
          guide,
          Math.max(
            0,
            distance - epsilon
          )
        );

      const after =
        svgGeometryPointAtLength(
          guide,
          Math.min(
            length,
            distance + epsilon
          )
        );

      const beforeCanvas =
        canvasPointFromLocal(
          guide,
          before.x,
          before.y
        );

      const afterCanvas =
        canvasPointFromLocal(
          guide,
          after.x,
          after.y
        );

      rotation =
        Math.atan2(
          afterCanvas.y -
            beforeCanvas.y,
          afterCanvas.x -
            beforeCanvas.x
        ) *
        180 /
        Math.PI +
        90 +
        settings.rotation;
    }

    const progressionScale =
      Math.max(
        0.05,
        1 +
        (
          settings.scaleStep *
          index
        ) /
        100
      );

    clone.dataset.rotation =
      String(rotation);

    clone.dataset.scaleX =
      String(
        baseScale.x *
        progressionScale
      );

    clone.dataset.scaleY =
      String(
        baseScale.y *
        progressionScale
      );

    repeat.appendChild(clone);

    applyObjectTransform(clone);

    const actualCenter =
      radialRepeatElementCanvasCenter(
        clone
      );

    const currentTranslation =
      getTranslation(clone);

    clone.dataset.tx =
      String(
        currentTranslation.x +
        target.x -
        actualCenter.x
      );

    clone.dataset.ty =
      String(
        currentTranslation.y +
        target.y -
        actualCenter.y
      );

    applyObjectTransform(clone);
  }

  repeat.dataset.pathRepeatSettings =
    JSON.stringify(settings);

  applyObjectTransform(repeat);
}

function createPathRepeatFromSelected() {
  const items =
    topLevelSelectedItems();

  if (items.length !== 2) {
    toolStatus.textContent =
      "Select one shape and one path";
    return null;
  }

  const guideCandidates =
    items.filter(
      pathRepeatGuideCandidate
    );

  if (!guideCandidates.length) {
    toolStatus.textContent =
      "One selected object must be a path or line";
    return null;
  }

  const guide =
    guideCandidates[
      guideCandidates.length - 1
    ];

  const source =
    items.find(
      item =>
        item !== guide
    );

  if (
    !source ||
    isRasterImageElement(source)
  ) {
    toolStatus.textContent =
      "Repeat Along Path currently supports vector/text source objects";
    return null;
  }

  const repeat =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  objectCounter += 1;

  repeat.dataset.object = "true";
  repeat.dataset.group = "true";
  repeat.dataset.pathRepeat = "true";
  repeat.dataset.name =
    `Path Repeat ${objectCounter}`;
  repeat.dataset.tx = "0";
  repeat.dataset.ty = "0";
  repeat.dataset.rotation = "0";
  repeat.dataset.scaleX = "1";
  repeat.dataset.scaleY = "1";
  repeat.dataset.hidden = "false";
  repeat.dataset.locked = "false";

  repeat.dataset.pathRepeatSource =
    JSON.stringify(
      serializeElementForProject(source)
    );

  repeat.dataset.pathRepeatGuide =
    JSON.stringify(
      serializeElementForProject(guide)
    );

  repeat.dataset.pathRepeatSettings =
    JSON.stringify(
      normalizePathRepeatSettings({
        count: pathRepeatCount.value,
        start: pathRepeatStart.value,
        end: pathRepeatEnd.value,
        orientation:
          pathRepeatOrientation.value,
        rotation:
          pathRepeatRotation.value,
        scaleStep:
          pathRepeatScale.value,
        committed: false
      })
    );

  const order = [...art.children];
  const sourceIndex =
    order.indexOf(source);
  const guideIndex =
    order.indexOf(guide);

  const later =
    sourceIndex > guideIndex
      ? source
      : guide;

  art.insertBefore(
    repeat,
    later.nextSibling
  );

  source.remove();
  guide.remove();

  pathRepeatPanelRequested = true;

  renderPathRepeat(repeat);

  setSelection(
    [repeat],
    repeat
  );

  syncPathRepeatPanel();
  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "Repeat Along Path Created",
    detail:
      `${pathRepeatCount.value} live copies`
  });

  toolStatus.textContent =
    "Repeat Along Path: live preview active";

  return repeat;
}

function currentPathRepeatSettings() {
  const repeat =
    selectedPathRepeat();

  const previous =
    repeat
      ? normalizePathRepeatSettings(
          pathRepeatSettings(repeat) || {}
        )
      : normalizePathRepeatSettings();

  return normalizePathRepeatSettings({
    count: pathRepeatCount.value,
    start: pathRepeatStart.value,
    end: pathRepeatEnd.value,
    orientation:
      pathRepeatOrientation.value,
    rotation:
      pathRepeatRotation.value,
    scaleStep:
      pathRepeatScale.value,
    committed:
      previous.committed
  });
}

function updateSelectedPathRepeatLive(
  record = false
) {
  const repeat =
    selectedPathRepeat();

  if (!repeat) return;

  const settings =
    currentPathRepeatSettings();

  repeat.dataset.pathRepeatSettings =
    JSON.stringify(settings);

  renderPathRepeat(repeat);
  drawSelection();
  renderLayers();

  if (record) {
    recordHistory({
      label:
        "Repeat Along Path Updated",
      detail:
        `${settings.count} copies`
    });
  } else {
    scheduleAutosave();
  }
}

function commitSelectedPathRepeat() {
  if (pathRepeatShapeEdit) {
    endPathRepeatShapeEdit({
      selectRepeat: true,
      keepPanel: true
    });
  }

  const repeat =
    selectedPathRepeat();

  if (!repeat) return false;

  const settings =
    normalizePathRepeatSettings(
      pathRepeatSettings(repeat) || {}
    );

  settings.committed = true;

  repeat.dataset.pathRepeatSettings =
    JSON.stringify(settings);

  pathRepeatGuideEdit = false;
  pathRepeatGuideDrag = null;

  pathRepeatPanelRequested = false;
  pathRepeatPanel.hidden = true;

  document
    .querySelectorAll(".path-repeat-tool")
    .forEach(
      button =>
        button.classList.remove("active")
    );

  drawSelection();
  renderLayers();

  recordHistory({
    label:
      "Repeat Along Path Committed",
    detail:
      `${settings.count} copies`
  });

  scheduleAutosave();

  toolStatus.textContent =
    "Repeat Along Path committed";

  return true;
}

function expandPathRepeatToPaths(
  repeat = selectedPathRepeat()
) {
  if (pathRepeatShapeEdit) {
    endPathRepeatShapeEdit({
      selectRepeat: true,
      keepPanel: true
    });

    repeat =
      selectedPathRepeat();
  }

  if (!repeat) return false;

  const children =
    [...repeat.children].filter(
      child =>
        child.dataset.pathRepeatChild === "true"
    );

  if (!children.length) return false;

  const parent =
    repeat.parentNode;

  const repeatTranslation =
    getTranslation(repeat);

  const created = [];

  children.forEach(child => {
    const clone =
      child.cloneNode(true);

    clone.dataset.object = "true";
    delete clone.dataset.groupChild;
    delete clone.dataset.pathRepeatChild;
    delete clone.dataset.pathRepeatIndex;

    const translation =
      getTranslation(clone);

    clone.dataset.tx =
      String(
        translation.x +
        repeatTranslation.x
      );

    clone.dataset.ty =
      String(
        translation.y +
        repeatTranslation.y
      );

    applyObjectTransform(clone);

    parent.insertBefore(
      clone,
      repeat
    );

    created.push(clone);
  });

  repeat.remove();

  pathRepeatGuideEdit = false;
  pathRepeatGuideDrag = null;
  pathRepeatPanelRequested = false;
  pathRepeatPanel.hidden = true;

  setSelection(
    created,
    created[
      created.length - 1
    ] || null
  );

  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "Repeat Along Path Expanded",
    detail:
      `${created.length} objects`
  });

  return true;
}

function positionPathRepeatPanel() {
  if (pathRepeatPanel.hidden) return;

  if (pathRepeatPanelManualPosition) {
    pathRepeatPanel.style.left =
      `${pathRepeatPanelManualPosition.left}px`;
    pathRepeatPanel.style.top =
      `${pathRepeatPanelManualPosition.top}px`;
    return;
  }

  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    pathRepeatPanel.getBoundingClientRect();

  pathRepeatPanel.style.left =
    `${Math.max(
      8,
      (
        stageRect.width -
        panelRect.width
      ) / 2
    )}px`;

  pathRepeatPanel.style.top =
    "12px";
}

function syncPathRepeatPanel() {
  const repeat =
    activePathRepeatForPanel();

  const settings =
    repeat
      ? normalizePathRepeatSettings(
          pathRepeatSettings(repeat) || {}
        )
      : null;

  const editing =
    Boolean(
      repeat &&
      pathRepeatPanelRequested
    );

  document
    .querySelectorAll(".path-repeat-tool")
    .forEach(
      button =>
        button.classList.toggle(
          "active",
          editing
        )
    );

  pathRepeatPanel.hidden =
    !editing;

  if (!repeat) return;

  pathRepeatCount.value =
    settings.count;
  pathRepeatStart.value =
    settings.start;
  pathRepeatEnd.value =
    settings.end;
  pathRepeatOrientation.value =
    settings.orientation;
  pathRepeatRotation.value =
    settings.rotation;
  pathRepeatScale.value =
    settings.scaleStep;

  editPathRepeatGuideButton.classList.toggle(
    "active",
    pathRepeatGuideEdit
  );

  editPathRepeatGuideButton.textContent =
    pathRepeatGuideEdit
      ? "Editing Path"
      : "Edit Path";

  editPathRepeatShapeButton.classList.toggle(
    "active",
    Boolean(
      pathRepeatShapeEdit
    )
  );

  editPathRepeatShapeButton.textContent =
    pathRepeatShapeEdit
      ? "Editing Shape"
      : "Edit Shape";

  requestAnimationFrame(
    positionPathRepeatPanel
  );
}

function beginPathRepeatPanelDrag(event) {
  if (event.button !== 0) return;

  const rect =
    pathRepeatPanel.getBoundingClientRect();

  const stageRect =
    stage.getBoundingClientRect();

  pathRepeatPanelDrag = {
    pointerId: event.pointerId,
    offsetX:
      event.clientX - rect.left,
    offsetY:
      event.clientY - rect.top,
    stageLeft: stageRect.left,
    stageTop: stageRect.top
  };

  pathRepeatPanel.setPointerCapture(
    event.pointerId
  );

  event.preventDefault();
}

function updatePathRepeatPanelDrag(event) {
  if (
    !pathRepeatPanelDrag ||
    pathRepeatPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  pathRepeatPanelManualPosition = {
    left: Math.max(
      8,
      event.clientX -
        pathRepeatPanelDrag.stageLeft -
        pathRepeatPanelDrag.offsetX
    ),
    top: Math.max(
      8,
      event.clientY -
        pathRepeatPanelDrag.stageTop -
        pathRepeatPanelDrag.offsetY
    )
  };

  positionPathRepeatPanel();
}

function endPathRepeatPanelDrag(event) {
  if (
    !pathRepeatPanelDrag ||
    pathRepeatPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  if (
    pathRepeatPanel.hasPointerCapture(
      event.pointerId
    )
  ) {
    pathRepeatPanel.releasePointerCapture(
      event.pointerId
    );
  }

  pathRepeatPanelDrag = null;
}

[
  pathRepeatCount,
  pathRepeatStart,
  pathRepeatEnd,
  pathRepeatOrientation,
  pathRepeatRotation,
  pathRepeatScale
].forEach(control => {
  control.addEventListener(
    "input",
    () =>
      updateSelectedPathRepeatLive(false)
  );

  control.addEventListener(
    "change",
    () =>
      updateSelectedPathRepeatLive(true)
  );
});



editPathRepeatShapeButton.addEventListener(
  "click",
  () => {
    if (pathRepeatShapeEdit) {
      endPathRepeatShapeEdit({
        selectRepeat: true,
        keepPanel: true
      });

      toolStatus.textContent =
        "Repeat Along Path: shape editing off";

      return;
    }

    beginPathRepeatShapeEdit();
  }
);

editPathRepeatGuideButton.addEventListener(
  "click",
  () => {
    if (pathRepeatShapeEdit) {
      endPathRepeatShapeEdit({
        selectRepeat: true,
        keepPanel: true
      });
    }

    if (!selectedPathRepeat()) {
      return;
    }

    pathRepeatGuideEdit =
      !pathRepeatGuideEdit;

    pathRepeatGuideDrag =
      null;

    editPathRepeatGuideButton.classList.toggle(
      "active",
      pathRepeatGuideEdit
    );

    editPathRepeatGuideButton.textContent =
      pathRepeatGuideEdit
        ? "Editing Path"
        : "Edit Path";

    drawSelection();

    toolStatus.textContent =
      pathRepeatGuideEdit
        ? "Repeat Along Path: drag path anchors and handles"
        : "Repeat Along Path: path editing off";
  }
);

donePathRepeatPanelButton.addEventListener(
  "click",
  () => {
    commitSelectedPathRepeat();
  }
);

expandPathRepeatPanelButton.addEventListener(
  "click",
  () => {
    expandPathRepeatToPaths();
  }
);

closePathRepeatPanelButton.addEventListener(
  "click",
  () => {
    if (pathRepeatShapeEdit) {
      endPathRepeatShapeEdit({
        selectRepeat: true,
        keepPanel: false
      });
    }

    pathRepeatGuideEdit = false;
    pathRepeatGuideDrag = null;
    pathRepeatPanelRequested = false;
    pathRepeatPanel.hidden = true;
    syncPathRepeatPanel();
    drawSelection();
  }
);

pathRepeatPanel.addEventListener(
  "pointerdown",
  event => {
    if (
      event.target.closest(
        "[data-path-repeat-panel-drag='true']"
      ) &&
      !event.target.closest(
        "button, input, select"
      )
    ) {
      beginPathRepeatPanelDrag(event);
    }
  }
);

pathRepeatPanel.addEventListener(
  "pointermove",
  updatePathRepeatPanelDrag
);

pathRepeatPanel.addEventListener(
  "pointerup",
  endPathRepeatPanelDrag
);

pathRepeatPanel.addEventListener(
  "pointercancel",
  endPathRepeatPanelDrag
);


function isRepeatGrid(
  element
) {
  return Boolean(
    element &&
    element.dataset.repeatGrid ===
      "true"
  );
}

function repeatGridSettings(
  element
) {
  if (
    !isRepeatGrid(
      element
    )
  ) {
    return null;
  }

  try {
    return JSON.parse(
      element.dataset.repeatGridSettings ||
      "{}"
    );
  } catch {
    return null;
  }
}

function repeatGridSourceData(
  element
) {
  if (
    !isRepeatGrid(
      element
    )
  ) {
    return null;
  }

  try {
    return JSON.parse(
      element.dataset.repeatGridSource ||
      "null"
    );
  } catch {
    return null;
  }
}

function normalizeRepeatGridSettings(
  settings = {}
) {
  return {
    columns:
      Math.max(
        1,
        Math.min(
          30,
          Math.round(
            Number(
              settings.columns
            ) || 1
          )
        )
      ),
    rows:
      Math.max(
        1,
        Math.min(
          30,
          Math.round(
            Number(
              settings.rows
            ) || 1
          )
        )
      ),
    spacingX:
      Math.max(
        -1000,
        Math.min(
          5000,
          Number(
            settings.spacingX
          ) || 0
        )
      ),
    spacingY:
      Math.max(
        -1000,
        Math.min(
          5000,
          Number(
            settings.spacingY
          ) || 0
        )
      ),
    rotationStep:
      Math.max(
        -360,
        Math.min(
          360,
          Number(
            settings.rotationStep
          ) || 0
        )
      ),
    scaleStep:
      Math.max(
        -90,
        Math.min(
          300,
          Number(
            settings.scaleStep
          ) || 0
        )
      )
  };
}

function repeatGridSourceElement(
  repeat
) {
  const data =
    repeatGridSourceData(
      repeat
    );

  if (!data) return null;

  return createElementFromProject(
    data,
    false
  );
}

function prepareRepeatGridChild(
  child,
  index
) {
  child.removeAttribute(
    "data-object"
  );

  child.dataset.groupChild =
    "true";

  child.dataset.repeatGridChild =
    "true";

  child.dataset.repeatGridIndex =
    String(index);

  delete child.dataset.strokeProfileId;

  child
    .querySelectorAll(
      "[data-object]"
    )
    .forEach(
      node => {
        node.removeAttribute(
          "data-object"
        );

        node.dataset.groupChild =
          "true";
      }
    );
}

function renderRepeatGrid(
  repeat
) {
  if (
    !isRepeatGrid(
      repeat
    )
  ) {
    return;
  }

  const settings =
    normalizeRepeatGridSettings(
      repeatGridSettings(
        repeat
      ) || {}
    );

  const source =
    repeatGridSourceElement(
      repeat
    );

  if (!source) return;

  const sourceBox =
    source.getBBox();

  const sourceWidth =
    Math.max(
      1,
      sourceBox.width
    );

  const sourceHeight =
    Math.max(
      1,
      sourceBox.height
    );

  repeat.replaceChildren();

  let index = 0;

  for (
    let row = 0;
    row < settings.rows;
    row += 1
  ) {
    for (
      let column = 0;
      column < settings.columns;
      column += 1
    ) {
      const clone =
        repeatGridSourceElement(
          repeat
        );

      if (!clone) continue;

      prepareRepeatGridChild(
        clone,
        index
      );

      const sourceTranslation =
        getTranslation(
          clone
        );

      const baseRotation =
        getRotation(
          clone
        );

      const sourceScale =
        getObjectScale(
          clone
        );

      const progressionScale =
        Math.max(
          0.05,
          1 +
          (
            settings.scaleStep *
            index
          ) /
          100
        );

      clone.dataset.tx =
        String(
          sourceTranslation.x +
          column *
            (
              sourceWidth +
              settings.spacingX
            )
        );

      clone.dataset.ty =
        String(
          sourceTranslation.y +
          row *
            (
              sourceHeight +
              settings.spacingY
            )
        );

      clone.dataset.rotation =
        String(
          baseRotation +
          settings.rotationStep *
            index
        );

      clone.dataset.scaleX =
        String(
          sourceScale.x *
          progressionScale
        );

      clone.dataset.scaleY =
        String(
          sourceScale.y *
          progressionScale
        );

      applyObjectTransform(
        clone
      );

      repeat.appendChild(
        clone
      );

      index += 1;
    }
  }

  repeat.dataset.repeatGridSettings =
    JSON.stringify(
      settings
    );

  applyObjectTransform(
    repeat
  );
}

function createRepeatGridFromSelected() {
  const items =
    topLevelSelectedItems();

  if (
    items.length !== 1 ||
    isRepeatGrid(
      items[0]
    )
  ) {
    toolStatus.textContent =
      "Select one object to create a Repeat Grid";
    return null;
  }

  const source =
    items[0];

  if (
    isRasterImageElement(
      source
    )
  ) {
    toolStatus.textContent =
      "Repeat Grid currently supports vector/text objects";
    return null;
  }

  const repeat =
    document.createElementNS(
      SVG_NS,
      "g"
    );

  objectCounter += 1;

  repeat.dataset.object =
    "true";

  repeat.dataset.group =
    "true";

  repeat.dataset.repeatGrid =
    "true";

  repeat.dataset.name =
    `Repeat Grid ${objectCounter}`;

  repeat.dataset.tx =
    "0";

  repeat.dataset.ty =
    "0";

  repeat.dataset.rotation =
    "0";

  repeat.dataset.scaleX =
    "1";

  repeat.dataset.scaleY =
    "1";

  repeat.dataset.hidden =
    "false";

  repeat.dataset.locked =
    "false";

  repeat.dataset.repeatGridSource =
    JSON.stringify(
      serializeElementForProject(
        source
      )
    );

  repeat.dataset.repeatGridSettings =
    JSON.stringify(
      normalizeRepeatGridSettings({
        columns:
          repeatGridColumns.value,
        rows:
          repeatGridRows.value,
        spacingX:
          repeatGridSpacingX.value,
        spacingY:
          repeatGridSpacingY.value,
        rotationStep:
          repeatGridRotation.value,
        scaleStep:
          repeatGridScale.value
      })
    );

  art.insertBefore(
    repeat,
    source
  );

  source.remove();

  renderRepeatGrid(
    repeat
  );

  setSelection(
    [repeat],
    repeat
  );

  renderLayers();

  recordHistory({
    label:
      "Repeat Grid Created",
    detail:
      `${repeatGridColumns.value} × ${repeatGridRows.value} live repeat`
  });

  return repeat;
}


function selectedRepeatGrid() {
  return (
    selectedItems.length === 1 &&
    isRepeatGrid(
      selectedItems[0]
    )
  )
    ? selectedItems[0]
    : null;
}

function clampRepeatGridPanelPosition(
  left,
  top
) {
  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    repeatGridPanel.getBoundingClientRect();

  const padding = 8;

  return {
    left:
      Math.max(
        padding,
        Math.min(
          left,
          Math.max(
            padding,
            stageRect.width -
              panelRect.width -
              padding
          )
        )
      ),
    top:
      Math.max(
        padding,
        Math.min(
          top,
          Math.max(
            padding,
            stageRect.height -
              panelRect.height -
              padding
          )
        )
      )
  };
}

function positionRepeatGridPanel() {
  if (
    repeatGridPanel.hidden
  ) {
    return;
  }

  if (
    repeatGridPanelManualPosition
  ) {
    const clamped =
      clampRepeatGridPanelPosition(
        repeatGridPanelManualPosition.left,
        repeatGridPanelManualPosition.top
      );

    repeatGridPanelManualPosition =
      clamped;

    repeatGridPanel.style.left =
      `${clamped.left}px`;

    repeatGridPanel.style.top =
      `${clamped.top}px`;

    return;
  }

  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    repeatGridPanel.getBoundingClientRect();

  repeatGridPanel.style.left =
    `${Math.max(
      8,
      stageRect.width -
        panelRect.width -
        16
    )}px`;

  repeatGridPanel.style.top =
    "56px";
}

function syncRepeatGridPanel() {
  const repeat =
    selectedRepeatGrid();

  document
    .querySelectorAll(
      ".repeat-grid-tool"
    )
    .forEach(
      button =>
        button.classList.toggle(
          "active",
          Boolean(repeat)
        )
    );

  if (repeat) {
    document
      .querySelectorAll(
        ".radial-repeat-tool"
      )
      .forEach(
        button =>
          button.classList.remove(
            "active"
          )
      );
  }

  repeatGridPanel.hidden =
    !repeat;

  if (!repeat) return;

  const settings =
    normalizeRepeatGridSettings(
      repeatGridSettings(
        repeat
      ) || {}
    );

  repeatGridColumns.value =
    settings.columns;

  repeatGridRows.value =
    settings.rows;

  repeatGridSpacingX.value =
    settings.spacingX;

  repeatGridSpacingY.value =
    settings.spacingY;

  repeatGridRotation.value =
    settings.rotationStep;

  repeatGridScale.value =
    settings.scaleStep;

  requestAnimationFrame(
    positionRepeatGridPanel
  );
}

function beginRepeatGridPanelDrag(
  event
) {
  if (
    event.button !== 0
  ) {
    return;
  }

  const rect =
    repeatGridPanel.getBoundingClientRect();

  const stageRect =
    stage.getBoundingClientRect();

  repeatGridPanelDrag = {
    pointerId:
      event.pointerId,
    offsetX:
      event.clientX -
      rect.left,
    offsetY:
      event.clientY -
      rect.top,
    stageLeft:
      stageRect.left,
    stageTop:
      stageRect.top
  };

  repeatGridPanel.setPointerCapture(
    event.pointerId
  );

  event.preventDefault();
}

function updateRepeatGridPanelDrag(
  event
) {
  if (
    !repeatGridPanelDrag ||
    repeatGridPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  const next =
    clampRepeatGridPanelPosition(
      event.clientX -
        repeatGridPanelDrag.stageLeft -
        repeatGridPanelDrag.offsetX,
      event.clientY -
        repeatGridPanelDrag.stageTop -
        repeatGridPanelDrag.offsetY
    );

  repeatGridPanelManualPosition =
    next;

  repeatGridPanel.style.left =
    `${next.left}px`;

  repeatGridPanel.style.top =
    `${next.top}px`;
}

function endRepeatGridPanelDrag(
  event
) {
  if (
    !repeatGridPanelDrag ||
    repeatGridPanelDrag.pointerId !==
      event.pointerId
  ) {
    return;
  }

  if (
    repeatGridPanel.hasPointerCapture(
      event.pointerId
    )
  ) {
    repeatGridPanel.releasePointerCapture(
      event.pointerId
    );
  }

  repeatGridPanelDrag =
    null;
}

function currentRepeatGridInlineSettings() {
  return normalizeRepeatGridSettings({
    columns:
      repeatGridColumns.value,
    rows:
      repeatGridRows.value,
    spacingX:
      repeatGridSpacingX.value,
    spacingY:
      repeatGridSpacingY.value,
    rotationStep:
      repeatGridRotation.value,
    scaleStep:
      repeatGridScale.value
  });
}

function updateSelectedRepeatGridLive(
  record = false
) {
  const repeat =
    selectedRepeatGrid();

  if (!repeat) return;

  const settings =
    currentRepeatGridInlineSettings();

  repeat.dataset.repeatGridSettings =
    JSON.stringify(
      settings
    );

  renderRepeatGrid(
    repeat
  );

  drawSelection();
  updateTransformPanel();
  renderLayers();
  renderSelectionQuickMenu();

  if (record) {
    recordHistory({
      label:
        "Repeat Grid Updated",
      detail:
        `${settings.columns} × ${settings.rows} live repeat`
    });
  } else {
    scheduleAutosave();
  }
}

[
  repeatGridColumns,
  repeatGridRows,
  repeatGridSpacingX,
  repeatGridSpacingY,
  repeatGridRotation,
  repeatGridScale
].forEach(
  control => {
    control.addEventListener(
      "input",
      () => {
        updateSelectedRepeatGridLive(
          false
        );
      }
    );

    control.addEventListener(
      "change",
      () => {
        updateSelectedRepeatGridLive(
          true
        );
      }
    );
  }
);

expandRepeatGridPanelButton.addEventListener(
  "click",
  () => {
    const repeat =
      selectedRepeatGrid();

    if (repeat) {
      expandRepeatGridToPaths(
        repeat
      );
    }
  }
);

closeRepeatGridPanelButton.addEventListener(
  "click",
  () => {
    repeatGridPanel.hidden =
      true;
  }
);

repeatGridPanel.addEventListener(
  "pointerdown",
  event => {
    if (
      event.target.closest(
        "[data-repeat-grid-panel-drag='true']"
      ) &&
      !event.target.closest(
        "button"
      )
    ) {
      beginRepeatGridPanelDrag(
        event
      );
    }
  }
);

repeatGridPanel.addEventListener(
  "pointermove",
  updateRepeatGridPanelDrag
);

repeatGridPanel.addEventListener(
  "pointerup",
  endRepeatGridPanelDrag
);

repeatGridPanel.addEventListener(
  "pointercancel",
  endRepeatGridPanelDrag
);

function expandRepeatGridToPaths(
  repeat
) {
  if (
    !isRepeatGrid(
      repeat
    ) ||
    repeat.parentNode !== art
  ) {
    return [];
  }

  const revealed = [];

  const repeatTranslation =
    getTranslation(
      repeat
    );

  const repeatRotation =
    getRotation(
      repeat
    );

  const repeatScale =
    getObjectScale(
      repeat
    );

  /*
   * Repeat-grid groups are normally edited as one live object. Expansion
   * folds the parent transform into each child before promoting it.
   */
  [...repeat.children].forEach(
    child => {
      const childClone =
        child.cloneNode(
          true
        );

      if (
        child._anchors
      ) {
        childClone._anchors =
          child._anchors.map(
            anchor => ({
              ...anchor
            })
          );
      }

      childClone.dataset.object =
        "true";

      delete childClone.dataset.groupChild;
      delete childClone.dataset.repeatGridChild;
      delete childClone.dataset.repeatGridIndex;

      objectCounter += 1;

      childClone.dataset.name =
        `Repeat ${objectCounter}`;

      const childT =
        getTranslation(
          childClone
        );

      const childScale =
        getObjectScale(
          childClone
        );

      childClone.dataset.tx =
        String(
          childT.x +
          repeatTranslation.x
        );

      childClone.dataset.ty =
        String(
          childT.y +
          repeatTranslation.y
        );

      childClone.dataset.rotation =
        String(
          getRotation(
            childClone
          ) +
          repeatRotation
        );

      childClone.dataset.scaleX =
        String(
          childScale.x *
          repeatScale.x
        );

      childClone.dataset.scaleY =
        String(
          childScale.y *
          repeatScale.y
        );

      applyObjectTransform(
        childClone
      );

      let expanded =
        childClone;

      if (
        !isGroup(
          childClone
        )
      ) {
        expanded =
          convertElementToPath(
            childClone
          );
      }

      art.insertBefore(
        expanded,
        repeat
      );

      applyLayerState(
        expanded
      );

      normalizePathForEditing(
        expanded
      );

      revealed.push(
        expanded
      );
    }
  );

  repeat.remove();

  setSelection(
    revealed,
    revealed[
      revealed.length - 1
    ] || null
  );

  renderLayers();
  drawSelection();

  recordHistory({
    label:
      "Repeat Grid Expanded",
    detail:
      `${revealed.length} independently editable object${revealed.length === 1 ? "" : "s"}`
  });

  toolStatus.textContent =
    `Expanded Repeat Grid to ${revealed.length} objects`;

  return revealed;
}

function isGroup(element) {
  return element?.dataset.group === "true";
}

function topLevelSelectedItems() {
  return selectedItems.filter(
    element =>
      isLayerInteractive(element) &&
      element.parentNode === art
  );
}

function groupSelected() {
  const items = topLevelSelectedItems();

  if (items.length < 2) {
    toolStatus.textContent = "Select at least two objects to group";
    return;
  }

  const artOrder = [...art.children];
  const ordered = artOrder.filter(element => items.includes(element));
  const highest = ordered[ordered.length - 1];
  const insertionPoint = highest.nextSibling;

  objectCounter++;

  const group = document.createElementNS(SVG_NS, "g");
  group.dataset.object = "true";
  group.dataset.group = "true";
  group.dataset.name = `Group ${objectCounter}`;
  group.dataset.tx = "0";
  group.dataset.ty = "0";
  group.dataset.rotation = "0";
  group.dataset.scaleX = "1";
  group.dataset.scaleY = "1";
  group.dataset.hidden = "false";
  group.dataset.locked = "false";

  ordered.forEach(element => {
    element.removeAttribute("data-object");
    element.dataset.groupChild = "true";
    group.appendChild(element);
  });

  art.insertBefore(group, insertionPoint);
  applyObjectTransform(group);
  setSelection([group], group);
  recordHistory({ label: "Objects Grouped", detail: `${ordered.length} objects grouped` });
  toolStatus.textContent = `Grouped ${ordered.length} objects`;
}

function ungroupSelected() {
  const groups = selectedItems.filter(
    element =>
      isLayerInteractive(element) &&
      isGroup(element) &&
      !isRepeatGrid(element) &&
      !isPathRepeat(element) &&
      !isThreeDExtrude(element) &&
      !isArtBrushObject(element) &&
      element.parentNode === art
  );

  if (!groups.length) {
    toolStatus.textContent = "Select a group to ungroup";
    return;
  }

  const revealed = [];

  groups.forEach(group => {
    const groupTranslation = getTranslation(group);
    const children = [...group.children];

    children.forEach(child => {
      const childTranslation = getTranslation(child);

      child.dataset.object = "true";
      delete child.dataset.groupChild;

      child.dataset.tx = String(
        childTranslation.x + groupTranslation.x
      );
      child.dataset.ty = String(
        childTranslation.y + groupTranslation.y
      );

      if (child.dataset.rotation === undefined) {
        child.dataset.rotation = "0";
      }

      /*
       * Groups intentionally use translation-only editing. Folding that
       * translation into each child keeps the artwork visually stationary
       * when it is ungrouped.
       */
      applyObjectTransform(child);
      art.insertBefore(child, group);
      applyLayerState(child);
      normalizePathForEditing(child);
      revealed.push(child);
    });

    group.remove();
  });

  setSelection(
    revealed,
    revealed[revealed.length - 1] || null
  );
  recordHistory({
    label: "Objects Ungrouped",
    detail: groups.length === 1 ? "Group released" : `${groups.length} groups released`
  });
  toolStatus.textContent =
    `Ungrouped ${groups.length === 1 ? "group" : `${groups.length} groups`}`;
}


/* ---------------- ADVANCED TRANSFORM TOOLS ---------------- */

function selectedTransformableItems() {
  return selectedItems.filter(
    element =>
      element?.isConnected &&
      element.parentNode === art &&
      isLayerInteractive(element)
  );
}

function normalizeRotationDegrees(
  value
) {
  let next =
    Number(value) || 0;

  while (next <= -180) {
    next += 360;
  }

  while (next > 180) {
    next -= 360;
  }

  return next;
}

function mirrorPerspectiveSource(
  element,
  axis
) {
  const source =
    perspective2ShapeSourceData(
      element
    );

  if (
    !source ||
    !perspective2State.visible
  ) {
    return false;
  }

  const centerX =
    (
      Number(source.startX) +
      Number(source.endX)
    ) / 2;

  const centerY =
    (
      Number(source.startY) +
      Number(source.endY)
    ) / 2;

  if (
    axis === "horizontal"
  ) {
    const startX =
      Number(source.startX);
    const endX =
      Number(source.endX);

    source.startX =
      centerX +
      (
        centerX -
        startX
      );

    source.endX =
      centerX +
      (
        centerX -
        endX
      );
  } else {
    const startY =
      Number(source.startY);
    const endY =
      Number(source.endY);

    source.startY =
      centerY +
      (
        centerY -
        startY
      );

    source.endY =
      centerY +
      (
        centerY -
        endY
      );
  }

  setPerspective2ShapeSourceData(
    element,
    source
  );

  perspective2ProjectedPathFromSource(
    element,
    source
  );

  return true;
}

function mirrorElement(
  element,
  axis
) {
  if (
    !element ||
    !element.isConnected
  ) {
    return;
  }

  if (
    element.dataset.perspective2 ===
      "true" &&
    element.dataset.perspective2Source &&
    mirrorPerspectiveSource(
      element,
      axis
    )
  ) {
    return;
  }

  const scale =
    getObjectScale(
      element
    );

  if (
    axis === "horizontal"
  ) {
    element.dataset.scaleX =
      String(
        -scale.x
      );
  } else {
    element.dataset.scaleY =
      String(
        -scale.y
      );
  }

  applyObjectTransform(
    element
  );

  if (
    isRasterImageElement(
      element
    )
  ) {
    ensureImageCropClip(
      element,
      imageCropForElement(
        element
      )
    );
  }
}

function rotateElementBy(
  element,
  degrees
) {
  if (
    !element ||
    !element.isConnected
  ) {
    return;
  }

  element.dataset.rotation =
    String(
      normalizeRotationDegrees(
        getRotation(
          element
        ) +
        degrees
      )
    );

  applyObjectTransform(
    element
  );
}

function resetElementRotation(
  element
) {
  if (!element) return;

  element.dataset.rotation =
    "0";

  applyObjectTransform(
    element
  );
}

function resetElementScale(
  element
) {
  if (!element) return;

  element.dataset.scaleX =
    "1";

  element.dataset.scaleY =
    "1";

  applyObjectTransform(
    element
  );

  if (
    isRasterImageElement(
      element
    )
  ) {
    ensureImageCropClip(
      element,
      imageCropForElement(
        element
      )
    );
  }
}

function runAdvancedTransformAction(
  action
) {
  const items =
    selectedTransformableItems();

  if (!items.length) {
    toolStatus.textContent =
      "Select an object to transform";
    return;
  }

  items.forEach(
    element => {
      if (
        action ===
          "mirror-horizontal"
      ) {
        mirrorElement(
          element,
          "horizontal"
        );
      } else if (
        action ===
          "mirror-vertical"
      ) {
        mirrorElement(
          element,
          "vertical"
        );
      } else if (
        action ===
          "rotate-left"
      ) {
        rotateElementBy(
          element,
          -90
        );
      } else if (
        action ===
          "rotate-right"
      ) {
        rotateElementBy(
          element,
          90
        );
      } else if (
        action ===
          "reset-rotation"
      ) {
        resetElementRotation(
          element
        );
      } else if (
        action ===
          "reset-scale"
      ) {
        resetElementScale(
          element
        );
      }
    }
  );

  drawSelection();
  renderLayers();
  updatePropertyControls();

  const labels = {
    "mirror-horizontal":
      "Mirrored Horizontally",
    "mirror-vertical":
      "Mirrored Vertically",
    "rotate-left":
      "Rotated −90°",
    "rotate-right":
      "Rotated +90°",
    "reset-rotation":
      "Rotation Reset",
    "reset-scale":
      "Scale Reset"
  };

  recordHistory({
    label:
      labels[action] ||
      "Transform Applied",
    detail:
      items.length === 1
        ? historyObjectLabel(
            items[0]
          )
        : `${items.length} objects`
  });

  toolStatus.textContent =
    labels[action] ||
    "Transform applied";
}

function clampAdvancedTransformPanelPosition(
  left,
  top
) {
  const stageRect =
    stage.getBoundingClientRect();

  const panelRect =
    advancedTransformPanel
      .getBoundingClientRect();

  const padding = 8;

  return {
    left:
      Math.max(
        padding,
        Math.min(
          left,
          Math.max(
            padding,
            stageRect.width -
              panelRect.width -
              padding
          )
        )
      ),
    top:
      Math.max(
        padding,
        Math.min(
          top,
          Math.max(
            padding,
            stageRect.height -
              panelRect.height -
              padding
          )
        )
      )
  };
}

function positionAdvancedTransformPanel() {
  if (
    advancedTransformPanel.hidden
  ) {
    return;
  }

  if (
    advancedTransformPanelManualPosition
  ) {
    const next =
      clampAdvancedTransformPanelPosition(
        advancedTransformPanelManualPosition.left,
        advancedTransformPanelManualPosition.top
      );

    advancedTransformPanelManualPosition =
      next;

    advancedTransformPanel.style.left =
      `${next.left}px`;

    advancedTransformPanel.style.top =
      `${next.top}px`;

    return;
  }

  advancedTransformPanel.style.left =
    "16px";

  advancedTransformPanel.style.top =
    "56px";
}

function toggleAdvancedTransformPanel(
  force = null
) {
  const next =
    force === null
      ? advancedTransformPanel.hidden
      : Boolean(force);

  advancedTransformPanel.hidden =
    !next;

  advancedTransformToggle.classList.toggle(
    "active",
    next
  );

  if (next) {
    requestAnimationFrame(
      positionAdvancedTransformPanel
    );
  }
}

advancedTransformToggle.addEventListener(
  "click",
  event => {
    event.preventDefault();
    event.stopPropagation();
    toggleAdvancedTransformPanel();
  }
);

closeAdvancedTransformButton.addEventListener(
  "click",
  () => {
    toggleAdvancedTransformPanel(
      false
    );
  }
);

advancedTransformPanel.addEventListener(
  "click",
  event => {
    const button =
      event.target.closest(
        "[data-transform-action]"
      );

    if (!button) return;

    runAdvancedTransformAction(
      button.dataset.transformAction
    );
  }
);

advancedTransformPanel.addEventListener(
  "pointerdown",
  event => {
    if (
      !event.target.closest(
        "[data-advanced-transform-drag='true']"
      ) ||
      event.target.closest(
        "button"
      ) ||
      event.button !== 0
    ) {
      return;
    }

    const rect =
      advancedTransformPanel
        .getBoundingClientRect();

    const stageRect =
      stage.getBoundingClientRect();

    advancedTransformPanelDrag = {
      pointerId:
        event.pointerId,
      offsetX:
        event.clientX -
        rect.left,
      offsetY:
        event.clientY -
        rect.top,
      stageLeft:
        stageRect.left,
      stageTop:
        stageRect.top
    };

    advancedTransformPanel
      .setPointerCapture(
        event.pointerId
      );

    event.preventDefault();
  }
);

advancedTransformPanel.addEventListener(
  "pointermove",
  event => {
    if (
      !advancedTransformPanelDrag ||
      advancedTransformPanelDrag.pointerId !==
        event.pointerId
    ) {
      return;
    }

    const next =
      clampAdvancedTransformPanelPosition(
        event.clientX -
          advancedTransformPanelDrag.stageLeft -
          advancedTransformPanelDrag.offsetX,
        event.clientY -
          advancedTransformPanelDrag.stageTop -
          advancedTransformPanelDrag.offsetY
      );

    advancedTransformPanelManualPosition =
      next;

    advancedTransformPanel.style.left =
      `${next.left}px`;

    advancedTransformPanel.style.top =
      `${next.top}px`;
  }
);

[
  "pointerup",
  "pointercancel"
].forEach(
  type => {
    advancedTransformPanel.addEventListener(
      type,
      event => {
        if (
          !advancedTransformPanelDrag ||
          advancedTransformPanelDrag.pointerId !==
            event.pointerId
        ) {
          return;
        }

        if (
          advancedTransformPanel
            .hasPointerCapture(
              event.pointerId
            )
        ) {
          advancedTransformPanel
            .releasePointerCapture(
              event.pointerId
            );
        }

        advancedTransformPanelDrag =
          null;
      }
    );
  }
);

/* ---------------- OBJECT COMMANDS ---------------- */

function selectedTopLevelItemsInStackOrder() {
  const selectedSet = new Set(
    selectedItems.filter(
      element => element?.isConnected && element.parentNode === art
    )
  );
  return [...art.children].filter(element => selectedSet.has(element));
}

function bringSelectedToFront() {
  const items = selectedTopLevelItemsInStackOrder();
  if (!items.length) return;
  items.forEach(item => art.appendChild(item));
  renderLayers();
  drawSelection();
  recordHistory();
}

function sendSelectedToBack() {
  const items = selectedTopLevelItemsInStackOrder();
  if (!items.length) return;
  [...items].reverse().forEach(item => art.insertBefore(item, art.firstChild));
  renderLayers();
  drawSelection();
  recordHistory();
}

function bringSelectedForward() {
  const selectedSet = new Set(selectedTopLevelItemsInStackOrder());
  if (!selectedSet.size) return;

  const children = [...art.children];

  for (let i = children.length - 2; i >= 0; i--) {
    const item = children[i];
    if (selectedSet.has(item) && !selectedSet.has(children[i + 1])) {
      art.insertBefore(children[i + 1], item);
      children[i] = children[i + 1];
      children[i + 1] = item;
    }
  }

  renderLayers();
  drawSelection();
  recordHistory();
}

function sendSelectedBackward() {
  const selectedSet = new Set(selectedTopLevelItemsInStackOrder());
  if (!selectedSet.size) return;

  const children = [...art.children];

  for (let i = 1; i < children.length; i++) {
    const item = children[i];
    if (selectedSet.has(item) && !selectedSet.has(children[i - 1])) {
      art.insertBefore(item, children[i - 1]);
      children[i] = children[i - 1];
      children[i - 1] = item;
    }
  }

  renderLayers();
  drawSelection();
  recordHistory();
}

function contextMenuItem(label, action, options = {}) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "context-menu-item";
  button.dataset.contextAction = action;

  if (options.danger) button.classList.add("danger");

  const text = document.createElement("span");
  text.textContent = label;
  button.appendChild(text);

  if (options.shortcut) {
    const shortcut = document.createElement("span");
    shortcut.className = "context-menu-shortcut";
    shortcut.textContent = options.shortcut;
    button.appendChild(shortcut);
  }

  return button;
}

function contextMenuSeparator() {
  const separator = document.createElement("div");
  separator.className = "context-menu-separator";
  separator.setAttribute("role", "separator");
  return separator;
}

function closeCanvasContextMenu() {
  canvasContextMenu.hidden = true;
}

function placeCanvasContextMenu(clientX, clientY) {
  canvasContextMenu.style.left = `${clientX}px`;
  canvasContextMenu.style.top = `${clientY}px`;

  requestAnimationFrame(() => {
    const rect = canvasContextMenu.getBoundingClientRect();
    const pad = 8;
    const x = rect.right > window.innerWidth - pad
      ? Math.max(pad, window.innerWidth - rect.width - pad)
      : clientX;
    const y = rect.bottom > window.innerHeight - pad
      ? Math.max(pad, window.innerHeight - rect.height - pad)
      : clientY;

    canvasContextMenu.style.left = `${x}px`;
    canvasContextMenu.style.top = `${y}px`;
  });
}

function openCanvasContextMenu(event) {
  const target = event.target.closest("[data-object='true']");
  const validTarget = target && isLayerInteractive(target) ? target : null;

  if (validTarget) {
    if (!selectedItems.includes(validTarget)) {
      selectElement(validTarget);
    } else {
      selected = validTarget;
      drawSelection();
      renderLayers();
    }
  }

  if (!selectedItems.length) {
    closeCanvasContextMenu();
    return;
  }

  canvasContextMenu.replaceChildren();

  const multiple = selectedItems.length > 1;
  const single = multiple ? null : selectedItems[0];

  canvasContextMenu.append(
    contextMenuItem("Bring to Front", "bring-front"),
    contextMenuItem("Bring Forward", "bring-forward"),
    contextMenuItem("Send Backward", "send-backward"),
    contextMenuItem("Send to Back", "send-back"),
    contextMenuSeparator()
  );

  if (multiple) {
    canvasContextMenu.append(
      contextMenuItem("Group", "group", { shortcut: "Ctrl/Cmd+G" }),
      contextMenuItem("Align Horizontal Centers", "align-h"),
      contextMenuItem("Align Vertical Centers", "align-v"),
      contextMenuSeparator()
    );
  } else if (single && isGroup(single)) {
    canvasContextMenu.append(
      contextMenuItem("Ungroup", "ungroup"),
      contextMenuSeparator()
    );
  } else if (single) {
    let geometryActions = false;

    if (isTextElement(single)) {
      canvasContextMenu.append(
        contextMenuItem("Edit Text", "edit-text"),
        contextMenuItem("Convert Text to Outlines", "outline-text")
      );
      geometryActions = true;
    } else if (single.tagName !== "path") {
      canvasContextMenu.append(
        contextMenuItem("Convert to Path", "convert-path")
      );
      geometryActions = true;
    }

    if (!isTextElement(single) && isOffsetPathEligible(single)) {
      canvasContextMenu.append(
        contextMenuItem("Offset Path…", "offset-path")
      );
      geometryActions = true;
    }

    if (geometryActions) {
      canvasContextMenu.append(contextMenuSeparator());
    }
  }

  canvasContextMenu.append(
    contextMenuItem("Duplicate", "duplicate", { shortcut: "Ctrl/Cmd+D" }),
    contextMenuItem("Delete", "delete", { shortcut: "Del", danger: true })
  );

  canvasContextMenu.hidden = false;
  placeCanvasContextMenu(event.clientX, event.clientY);
}

function runCanvasContextAction(action) {
  if (action === "bring-front") bringSelectedToFront();
  if (action === "bring-forward") bringSelectedForward();
  if (action === "send-backward") sendSelectedBackward();
  if (action === "send-back") sendSelectedToBack();
  if (action === "duplicate") duplicateSelected();
  if (action === "delete") deleteSelected();
  if (action === "group") groupSelected();
  if (action === "ungroup") ungroupSelected();
  if (action === "convert-path") convertSelectedToPath();
  if (action === "edit-text" && isTextElement(selected)) beginTextEditing(selected);
  if (action === "outline-text") convertSelectedTextToOutlines();
  if (action === "offset-path") openOffsetPathModal();
  if (action === "align-h") alignSelectedObjects("hcenter");
  if (action === "align-v") alignSelectedObjects("vcenter");

  closeCanvasContextMenu();
  renderSelectionQuickMenu();
}

svg.addEventListener("contextmenu", event => {
  event.preventDefault();
  event.stopPropagation();
  openCanvasContextMenu(event);
});

canvasContextMenu.addEventListener("pointerdown", event => {
  event.stopPropagation();
});

canvasContextMenu.addEventListener("click", event => {
  const button = event.target.closest("[data-context-action]");
  if (!button) return;

  event.preventDefault();
  event.stopPropagation();
  runCanvasContextAction(button.dataset.contextAction);
});

document.addEventListener(
  "pointerdown",
  event => {
    if (!canvasContextMenu.contains(event.target)) {
      closeCanvasContextMenu();
    }

    if (!canvasTabContextMenu.contains(event.target)) {
      closeCanvasTabContextMenu();
    }
  },
  true
);


function copySelected() {
  const editableItems =
    selectedItems
      .filter(
        isLayerInteractive
      )
      .filter(
        item =>
          item.parentNode === art
      );

  if (!editableItems.length) {
    toolStatus.textContent =
      "Nothing selected to copy";
    return false;
  }

  /*
   * Preserve canvas stacking order rather than the order in which objects
   * happened to be selected.
   */
  const selectedSet =
    new Set(
      editableItems
    );

  vectorClipboard =
    [...art.children]
      .filter(element =>
        selectedSet.has(element)
      )
      .map(
        serializeElementForProject
      );

  vectorClipboardPasteCount = 0;

  toolStatus.textContent =
    editableItems.length === 1
      ? "Copied 1 object"
      : `Copied ${editableItems.length} objects`;

  return true;
}

function resetPastedElementIdentity(
  element,
  topLevel = true
) {
  if (!element) return;

  element.removeAttribute("id");

  delete element.dataset
    .strokeProfileId;

  /*
   * Gradient definitions use per-object ids in SVG <defs>. Retain the
   * gradient recipe but force the pasted object to receive a fresh id.
   */
  delete element.dataset
    .gradientId;

  if (topLevel) {
    objectCounter += 1;
    element.dataset.name =
      `${capitalize(element.tagName)} ${objectCounter}`;
    element.dataset.object =
      "true";
  }

  [...element.children].forEach(
    child =>
      resetPastedElementIdentity(
        child,
        false
      )
  );
}

function offsetPastedElement(
  element,
  amount
) {
  if (!element) return;

  const tx =
    Number(
      element.dataset.tx || 0
    );

  const ty =
    Number(
      element.dataset.ty || 0
    );

  element.dataset.tx =
    String(tx + amount);

  element.dataset.ty =
    String(ty + amount);

  applyObjectTransform(
    element
  );
}

function pasteClipboard() {
  if (!vectorClipboard.length) {
    toolStatus.textContent =
      "Clipboard is empty";
    return false;
  }

  vectorClipboardPasteCount += 1;

  const offset =
    20 *
    vectorClipboardPasteCount;

  const pasted = [];

  vectorClipboard.forEach(
    data => {
      const cloneData =
        JSON.parse(
          JSON.stringify(data)
        );

      const element =
        createElementFromProject(
          cloneData,
          true
        );

      resetPastedElementIdentity(
        element,
        true
      );

      art.appendChild(
        element
      );

      applyLayerState(
        element
      );

      offsetPastedElement(
        element,
        offset
      );

      pasted.push(
        element
      );
    }
  );

  /*
   * Rebuild paint definitions after ids have been regenerated so pasted
   * gradient objects remain independent from their originals.
   */
  restoreGradientDefinitions();
  refreshAllStrokeProfiles();

  setSelection(
    pasted,
    pasted[
      pasted.length - 1
    ]
  );

  renderLayers();

  recordHistory({
    label:
      pasted.length === 1
        ? "Object Pasted"
        : `${pasted.length} Objects Pasted`,
    detail:
      "Pasted from clipboard"
  });

  toolStatus.textContent =
    pasted.length === 1
      ? "Pasted 1 object"
      : `Pasted ${pasted.length} objects`;

  return true;
}

function cutSelected() {
  if (!copySelected()) {
    return false;
  }

  const count =
    selectedItems.length;

  deleteSelected();

  toolStatus.textContent =
    count === 1
      ? "Cut 1 object"
      : `Cut ${count} objects`;

  return true;
}


function updateRepeatActionMenuState() {
  if (!repeatActionMenuItem) {
    return;
  }

  repeatActionMenuItem.disabled =
    !lastRepeatAction;
}

function setLastRepeatAction(
  action
) {
  if (
    repeatActionApplying ||
    !action
  ) {
    return;
  }

  const meaningful =
    (
      action.type ===
        "move" &&
      (
        Math.abs(action.dx) >
          1e-6 ||
        Math.abs(action.dy) >
          1e-6
      )
    ) ||
    (
      action.type ===
        "rotate" &&
      Math.abs(
        action.delta
      ) >
        1e-6
    ) ||
    (
      action.type ===
        "scale" &&
      (
        Math.abs(
          action.scaleX -
            1
        ) >
          1e-6 ||
        Math.abs(
          action.scaleY -
            1
        ) >
          1e-6
      )
    );

  if (!meaningful) {
    return;
  }

  lastRepeatAction = {
    ...action
  };

  updateRepeatActionMenuState();
}

function cloneSelectionForRepeatAction() {
  const editableItems =
    selectedItems.filter(
      isLayerInteractive
    );

  if (!editableItems.length) {
    return [];
  }

  const clones = [];

  editableItems.forEach(
    item => {
      const clone =
        item.cloneNode(true);

      objectCounter += 1;

      clone.dataset.name =
        `${item.dataset.name || capitalize(item.tagName)} Copy ${objectCounter}`;

      delete clone.dataset
        .strokeProfileId;

      /*
       * Repeat Action copy starts exactly on the source. The repeated
       * transform itself supplies the displacement/rotation/scale.
       */
      const translation =
        getTranslation(item);

      clone.dataset.tx =
        String(
          translation.x
        );

      clone.dataset.ty =
        String(
          translation.y
        );

      clone.dataset.rotation =
        String(
          getRotation(item)
        );

      const scale =
        getObjectScale(item);

      clone.dataset.scaleX =
        String(scale.x);

      clone.dataset.scaleY =
        String(scale.y);

      if (item._anchors) {
        clone._anchors =
          item._anchors.map(
            anchor => ({
              ...anchor
            })
          );
      }

      applyObjectTransform(
        clone
      );

      art.appendChild(
        clone
      );

      clones.push(
        clone
      );
    }
  );

  setSelection(
    clones,
    clones[
      clones.length - 1
    ]
  );

  return clones;
}

function applyRepeatActionToElement(
  element,
  action
) {
  if (
    !element ||
    !action
  ) {
    return;
  }

  if (
    action.type ===
    "move"
  ) {
    const translation =
      getTranslation(
        element
      );

    element.dataset.tx =
      String(
        translation.x +
          action.dx
      );

    element.dataset.ty =
      String(
        translation.y +
          action.dy
      );
  }

  if (
    action.type ===
    "rotate"
  ) {
    element.dataset.rotation =
      String(
        getRotation(
          element
        ) +
        action.delta
      );
  }

  if (
    action.type ===
    "scale"
  ) {
    const scale =
      getObjectScale(
        element
      );

    element.dataset.scaleX =
      String(
        scale.x *
          action.scaleX
      );

    element.dataset.scaleY =
      String(
        scale.y *
          action.scaleY
      );
  }

  applyObjectTransform(
    element
  );
}

function repeatLastAction() {
  if (
    !lastRepeatAction
  ) {
    toolStatus.textContent =
      "Repeat Action: no move, rotate, or scale to repeat yet";

    return false;
  }

  if (
    !selectedItems
      .filter(
        isLayerInteractive
      )
      .length
  ) {
    toolStatus.textContent =
      "Repeat Action: select an object first";

    return false;
  }

  repeatActionApplying =
    true;

  try {
    const copy =
      Boolean(
        repeatActionCopy
          ?.checked
      );

    const targets =
      copy
        ? cloneSelectionForRepeatAction()
        : selectedItems.filter(
            isLayerInteractive
          );

    if (!targets.length) {
      return false;
    }

    targets.forEach(
      element =>
        applyRepeatActionToElement(
          element,
          lastRepeatAction
        )
    );

    setSelection(
      targets,
      targets[
        targets.length - 1
      ]
    );

    updatePropertyControls();
    drawSelection();
    renderLayers();

    const detail =
      lastRepeatAction.type ===
        "move"
        ? `Move ${lastRepeatAction.dx.toFixed(1)}, ${lastRepeatAction.dy.toFixed(1)}`
        : lastRepeatAction.type ===
            "rotate"
          ? `Rotate ${lastRepeatAction.delta.toFixed(1)}°`
          : `Scale ${lastRepeatAction.scaleX.toFixed(3)} × ${lastRepeatAction.scaleY.toFixed(3)}`;

    recordHistory({
      label:
        copy
          ? "Repeat Action Copy"
          : "Repeat Action",
      detail
    });

    toolStatus.textContent =
      copy
        ? `Repeated ${lastRepeatAction.type} on copy`
        : `Repeated ${lastRepeatAction.type}`;

    return true;
  } finally {
    repeatActionApplying =
      false;
  }
}

function duplicateSelected() {
  const editableItems = selectedItems.filter(isLayerInteractive);
  if (!editableItems.length) return;

  const clones = [];

  editableItems.forEach(item => {
    const clone = item.cloneNode(true);
    objectCounter++;
    clone.dataset.name = `${capitalize(clone.tagName)} ${objectCounter}`;
    delete clone.dataset.strokeProfileId;

    const t = getTranslation(item);
    clone.dataset.tx = t.x + 20;
    clone.dataset.ty = t.y + 20;
    if (clone.dataset.rotation === undefined) {
      clone.dataset.rotation = getRotation(item);
    }
    applyObjectTransform(clone);

    if (item._anchors) {
      clone._anchors = item._anchors.map(a => ({...a}));
    }

    art.appendChild(clone);
    clones.push(clone);
  });

  setSelection(clones, clones[clones.length - 1]);
  recordHistory({
    label:
      clones.length === 1
        ? `${historyObjectLabel(clones[0])} Duplicated`
        : `${clones.length} Objects Duplicated`,
    detail: "Duplicate created"
  });
}

function deleteSelected() {
  if (
    pathRepeatShapeEdit &&
    selectedItems.includes(
      pathRepeatShapeEdit.proxy
    )
  ) {
    endPathRepeatShapeEdit({
      selectRepeat: true,
      keepPanel: true
    });

    toolStatus.textContent =
      "Repeat Along Path: source edit cancelled";

    return;
  }

  const editableItems = selectedItems.filter(isLayerInteractive);

  if (!editableItems.length) {
    selected = null;
    selectedItems = [];
    selectionOverlay.innerHTML = "";
    selectionQuickMenu.hidden = true;
    renderSelectionQuickMenu();
    return;
  }

  editableItems.forEach(item => {
    removeStrokeProfileOverlay(
      item
    );
    item.remove();
  });

  selected = null;
  selectedItems = [];
  roundedCornerSelection.clear();
  selectionOverlay.innerHTML = "";
  selectionQuickMenu.replaceChildren();
  selectionQuickMenu.hidden = true;

  updateTransformPanel();
  updateAlignDistributeControls();
  renderLayers();
  renderSelectionQuickMenu();
  recordHistory({
    label:
      editableItems.length === 1
        ? "Object Deleted"
        : `${editableItems.length} Objects Deleted`,
    detail: "Removed from document"
  });
}

document.querySelector("#duplicateBtn").addEventListener("click", duplicateSelected);
document.querySelector("#deleteBtn").addEventListener("click", deleteSelected);

/* ---------------- LAYERS ---------------- */

function toggleLayerVisibility(element) {
  const willHide = !isLayerHidden(element);
  element.dataset.hidden = willHide ? "true" : "false";
  applyLayerState(element);

  if (willHide && selectedItems.includes(element)) {
    setSelection(
      selectedItems.filter(item => item !== element),
      selected === element ? null : selected
    );
  } else {
    drawSelection();
    renderLayers();
  }

  recordHistory();
}

function toggleLayerLock(element) {
  const willLock = !isLayerLocked(element);
  element.dataset.locked = willLock ? "true" : "false";
  applyLayerState(element);

  if (willLock && selectedItems.includes(element)) {
    setSelection(
      selectedItems.filter(item => item !== element),
      selected === element ? null : selected
    );
  } else {
    drawSelection();
    renderLayers();
  }

  recordHistory();
}

function reorderLayersFromPanel() {
  const topToBottom = [...layersPanel.querySelectorAll(".layer")]
    .map(row => row._layerElement)
    .filter(Boolean);

  [...topToBottom].reverse().forEach(element => {
    art.appendChild(element);
  });

  drawSelection();
  renderLayers();
  recordHistory();
}


function beginLayerRename(element, nameNode) {
  if (!element || !nameNode) return;

  const originalName = element.dataset.name || "Object";
  const input = document.createElement("input");

  input.type = "text";
  input.className = "layer-name-input";
  input.value = originalName;
  input.setAttribute("aria-label", "Layer name");

  let finished = false;

  function finish(commit) {
    if (finished) return;
    finished = true;

    if (commit) {
      const nextName = input.value.trim();

      if (nextName && nextName !== originalName) {
        element.dataset.name = nextName;
        recordHistory({
          label: "Layer Renamed",
          detail: `${originalName} → ${nextName}`
        });
      }
    }

    renderLayers();
  }

  input.addEventListener("click", event => {
    event.stopPropagation();
  });

  input.addEventListener("pointerdown", event => {
    event.stopPropagation();
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      finish(true);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      finish(false);
    }
  });

  input.addEventListener("blur", () => {
    finish(true);
  });

  nameNode.replaceWith(input);
  input.focus();
  input.select();
}


function layerIconForElement(element) {
  let icon = "▭";

  if (isRepeatGrid(element)) icon = "▦";
  else if (isGroup(element)) icon = "▦";
  else if (element.tagName === "ellipse") icon = "○";
  else if (element.tagName === "polygon") {
    icon = element.dataset.shapeType === "star" ? "☆" : "△";
  } else if (element.tagName === "line") {
    icon = "╱";
  } else if (element.tagName === "path") {
    icon = "⌁";
  }

  if (element.dataset.roundedPolygon === "true") {
    icon = element.dataset.shapeType === "star" ? "☆" : "△";
  }

  if (element.dataset.roundedRect === "true") icon = "▭";
  if (element.dataset.compoundShape === "true") icon = "◇";

  return icon;
}

function appendGroupChildRows(group, container, depth = 1) {
  const children = [...group.children].reverse();

  children.forEach(child => {
    const row = document.createElement("div");
    row.className = "layer group-child-layer";
    row.style.setProperty("--layer-depth", depth);
    row.draggable = false;

    if (isLayerHidden(child)) row.classList.add("hidden-layer");
    if (isLayerLocked(child)) row.classList.add("locked-layer");

    const spacer = document.createElement("span");
    spacer.className = "layer-child-spacer";

    const dragSpacer = document.createElement("span");
    dragSpacer.className = "layer-drag-spacer";

    const typeIcon = document.createElement("span");
    typeIcon.className = "layer-icon";
    typeIcon.textContent = layerIconForElement(child);

    const name = document.createElement("span");
    name.className = "layer-name layer-child-name";
    name.textContent = child.dataset.name || "Object";
    name.title = "Group child";

    const status = document.createElement("span");
    status.className = "layer-child-status";

    if (isLayerHidden(child)) {
      status.textContent = "○";
      status.title = "Hidden inside group";
    } else if (isLayerLocked(child)) {
      status.textContent = "🔒";
      status.title = "Locked inside group";
    }

    row.append(
      spacer,
      dragSpacer,
      typeIcon,
      name,
      status
    );

    container.appendChild(row);

    if (isGroup(child)) {
      const nestedKey = child.dataset.name || `nested-${depth}`;
      if (expandedLayerGroups.has(nestedKey)) {
        appendGroupChildRows(child, container, depth + 1);
      }
    }
  });
}

function renderLayers() {
  const objects = [...art.querySelectorAll(":scope > [data-object='true']")].reverse();
  objectCount.textContent = objects.length;
  layersPanel.innerHTML = "";

  objects.forEach(element => {
    applyLayerState(element);

    const row = document.createElement("div");
    row.className = "layer";
    row.draggable = true;
    row._layerElement = element;

    if (selectedItems.includes(element)) row.classList.add("selected");
    if (isGroup(element)) row.classList.add("group-layer");
    if (isLayerHidden(element)) row.classList.add("hidden-layer");
    if (isLayerLocked(element)) row.classList.add("locked-layer");

    const groupKey = element.dataset.name || `group-${[...art.children].indexOf(element)}`;
    const expanded = isGroup(element) && expandedLayerGroups.has(groupKey);

    const visibilityButton = document.createElement("button");
    visibilityButton.type = "button";
    visibilityButton.className = "layer-control visibility";
    visibilityButton.title = isLayerHidden(element) ? "Show layer" : "Hide layer";
    visibilityButton.setAttribute("aria-label", visibilityButton.title);
    visibilityButton.textContent = isLayerHidden(element) ? "○" : "◉";

    const dragHandle = document.createElement("span");
    dragHandle.className = "layer-drag-handle";
    dragHandle.title = "Drag to reorder";
    dragHandle.textContent = "⋮⋮";

    const typeIcon = document.createElement("span");
    typeIcon.className = "layer-icon";
    typeIcon.textContent = layerIconForElement(element);

    const nameWrap = document.createElement("div");
    nameWrap.className = "layer-name-wrap";

    if (isGroup(element)) {
      const expander = document.createElement("button");
      expander.type = "button";
      expander.className = "layer-expander";
      expander.title = expanded ? "Collapse group" : "Expand group";
      expander.setAttribute("aria-expanded", expanded ? "true" : "false");
      expander.textContent = expanded ? "▾" : "▸";

      expander.addEventListener("pointerdown", event => {
        event.stopPropagation();
      });

      expander.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();

        if (expandedLayerGroups.has(groupKey)) {
          expandedLayerGroups.delete(groupKey);
        } else {
          expandedLayerGroups.add(groupKey);
        }

        renderLayers();
      });

      nameWrap.appendChild(expander);
    } else {
      const expanderSpacer = document.createElement("span");
      expanderSpacer.className = "layer-expander-spacer";
      nameWrap.appendChild(expanderSpacer);
    }

    const name = document.createElement("span");
    name.className = "layer-name";
    name.textContent = element.dataset.name || "Object";
    name.title = "Double-click to rename";

    name.addEventListener("pointerdown", event => {
      event.stopPropagation();
    });

    name.addEventListener("click", event => {
      event.stopPropagation();
    });

    name.addEventListener("dblclick", event => {
      event.preventDefault();
      event.stopPropagation();
      beginLayerRename(element, name);
    });

    nameWrap.appendChild(name);

    const lockButton = document.createElement("button");
    lockButton.type = "button";
    lockButton.className = "layer-control lock";
    lockButton.title = isLayerLocked(element) ? "Unlock layer" : "Lock layer";
    lockButton.setAttribute("aria-label", lockButton.title);
    lockButton.textContent = isLayerLocked(element) ? "🔒" : "🔓";

    row.append(
      visibilityButton,
      dragHandle,
      typeIcon,
      nameWrap,
      lockButton
    );

    visibilityButton.addEventListener("click", event => {
      event.stopPropagation();
      toggleLayerVisibility(element);
    });

    lockButton.addEventListener("click", event => {
      event.stopPropagation();
      toggleLayerLock(element);
    });

    row.addEventListener("click", event => {
      if (
        event.target.closest(".layer-control") ||
        event.target.closest(".layer-name") ||
        event.target.closest(".layer-name-input") ||
        event.target.closest(".layer-expander")
      ) {
        return;
      }

      if (!isLayerInteractive(element)) return;

      if (activeTool !== "vertex") {
        setTool("select");
      }
      selectElement(element, event.shiftKey);
    });

    row.addEventListener("dragstart", event => {
      row.classList.add("dragging");
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", element.dataset.name || "layer");
    });

    row.addEventListener("dragend", () => {
      row.classList.remove("dragging");
    });

    row.addEventListener("dragover", event => {
      event.preventDefault();

      const draggingRow = layersPanel.querySelector(".layer.dragging");
      if (!draggingRow || draggingRow === row) return;

      const rect = row.getBoundingClientRect();
      const before = event.clientY < rect.top + rect.height / 2;

      layersPanel.insertBefore(
        draggingRow,
        before ? row : row.nextSibling
      );
    });

    row.addEventListener("drop", event => {
      event.preventDefault();
      reorderLayersFromPanel();
    });

    layersPanel.appendChild(row);

    if (isGroup(element) && expanded) {
      appendGroupChildRows(element, layersPanel, 1);
    }
  });
}

/* ---------------- ZOOM ---------------- */



function normalizeGuideData(guides) {
  if (!Array.isArray(guides)) return [];

  return guides
    .map(guide => ({
      id:
        String(
          guide?.id ||
          `guide-${Date.now()}-${Math.random().toString(36).slice(2)}`
        ),
      orientation:
        guide?.orientation === "horizontal"
          ? "horizontal"
          : "vertical",
      position:
        Number(guide?.position) || 0
    }))
    .filter(guide =>
      Number.isFinite(guide.position)
    );
}

function guideDocumentPositionFromClient(orientation, clientX, clientY) {
  const point = pointerPosition({
    clientX,
    clientY
  });

  return orientation === "vertical"
    ? point.x
    : point.y;
}

function snapGuidePositionToRuler(position, bypass = false) {
  if (bypass) {
    return position;
  }

  const majorStep =
    preferredRulerStep();

  const minorStep =
    majorStep / 2;

  if (
    !Number.isFinite(minorStep) ||
    minorStep <= 0
  ) {
    return position;
  }

  return (
    Math.round(position / minorStep) *
    minorStep
  );
}

function guideClientPosition(guide) {
  const point =
    guide.orientation === "vertical"
      ? documentPointToClient(
          guide.position,
          0
        )
      : documentPointToClient(
          0,
          guide.position
        );

  return guide.orientation === "vertical"
    ? point.x
    : point.y;
}

function renderGuides() {
  if (!guideOverlay) return;

  guideOverlay.classList.toggle(
    "guides-hidden",
    !guidesVisible
  );

  guideOverlay
    .querySelectorAll(".canvas-guide")
    .forEach(node => node.remove());

  if (!guidesVisible) {
    updateGuideMenuUi();
    return;
  }

  const stageRect =
    stage.getBoundingClientRect();

  documentGuides.forEach(guide => {
    const line =
      document.createElement("div");

    line.className =
      `canvas-guide ${guide.orientation}`;

    line.dataset.guideId =
      guide.id;

    if (guidesLocked) {
      line.classList.add("locked");
    }

    const client =
      guideClientPosition(guide);

    if (guide.orientation === "vertical") {
      line.style.left =
        `${client - stageRect.left}px`;
    } else {
      line.style.top =
        `${client - stageRect.top}px`;
    }

    line.addEventListener(
      "pointerdown",
      event => {
        if (
          guidesLocked ||
          event.button !== 0
        ) {
          return;
        }

        beginExistingGuideDrag(
          guide,
          line,
          event
        );
      }
    );

    guideOverlay.appendChild(
      line
    );
  });

  updateGuideMenuUi();
}

function updateGuideMenuUi() {
  if (guidesMenuItem) {
    const check =
      guidesMenuItem.querySelector(
        ".snap-check"
      );

    if (check) {
      check.textContent =
        guidesVisible ? "✓" : "";
    }

    guidesMenuItem.setAttribute(
      "aria-pressed",
      guidesVisible ? "true" : "false"
    );
  }

  if (lockGuidesMenuItem) {
    const check =
      lockGuidesMenuItem.querySelector(
        ".snap-check"
      );

    if (check) {
      check.textContent =
        guidesLocked ? "✓" : "";
    }

    lockGuidesMenuItem.setAttribute(
      "aria-pressed",
      guidesLocked ? "true" : "false"
    );
  }
}

function createGuidePreview(orientation) {
  const preview =
    document.createElement("div");

  preview.className =
    `canvas-guide-preview ${orientation}`;

  guideOverlay.appendChild(
    preview
  );

  return preview;
}

function updateGuidePreview(preview, orientation, clientX, clientY) {
  if (!preview) return;

  const rect =
    stage.getBoundingClientRect();

  if (orientation === "vertical") {
    preview.style.left =
      `${clientX - rect.left}px`;
  } else {
    preview.style.top =
      `${clientY - rect.top}px`;
  }
}

function beginNewGuideDrag(orientation, event) {
  if (
    event.button !== 0 ||
    guidesLocked
  ) {
    return;
  }

  guidesVisible = true;
  updateGuideMenuUi();

  const preview =
    createGuidePreview(
      orientation
    );

  guideDrag = {
    type: "new",
    orientation,
    preview,
    pointerId:
      event.pointerId
  };

  const startPosition =
    snapGuidePositionToRuler(
      guideDocumentPositionFromClient(
        orientation,
        event.clientX,
        event.clientY
      ),
      event.altKey
    );

  const startClient =
    orientation === "vertical"
      ? documentPointToClient(
          startPosition,
          0
        ).x
      : documentPointToClient(
          0,
          startPosition
        ).y;

  updateGuidePreview(
    preview,
    orientation,
    orientation === "vertical"
      ? startClient
      : event.clientX,
    orientation === "horizontal"
      ? startClient
      : event.clientY
  );

  window.addEventListener(
    "pointermove",
    handleGuidePointerMove
  );

  window.addEventListener(
    "pointerup",
    finishGuidePointerDrag,
    { once: true }
  );

  event.preventDefault();
  event.stopPropagation();
}

function beginExistingGuideDrag(guide, line, event) {
  line.classList.add("dragging");

  guideDrag = {
    type: "existing",
    guide,
    line,
    orientation:
      guide.orientation,
    pointerId:
      event.pointerId,
    originalPosition:
      guide.position
  };

  window.addEventListener(
    "pointermove",
    handleGuidePointerMove
  );

  window.addEventListener(
    "pointerup",
    finishGuidePointerDrag,
    { once: true }
  );

  event.preventDefault();
  event.stopPropagation();
}

function handleGuidePointerMove(event) {
  if (!guideDrag) return;

  if (guideDrag.preview) {
    const rawPosition =
      guideDocumentPositionFromClient(
        guideDrag.orientation,
        event.clientX,
        event.clientY
      );

    const snappedPosition =
      snapGuidePositionToRuler(
        rawPosition,
        event.altKey
      );

    const snappedClient =
      guideDrag.orientation === "vertical"
        ? documentPointToClient(
            snappedPosition,
            0
          ).x
        : documentPointToClient(
            0,
            snappedPosition
          ).y;

    updateGuidePreview(
      guideDrag.preview,
      guideDrag.orientation,
      guideDrag.orientation === "vertical"
        ? snappedClient
        : event.clientX,
      guideDrag.orientation === "horizontal"
        ? snappedClient
        : event.clientY
    );
  }

  if (
    guideDrag.type === "existing" &&
    guideDrag.guide
  ) {
    guideDrag.guide.position =
      snapGuidePositionToRuler(
        guideDocumentPositionFromClient(
          guideDrag.orientation,
          event.clientX,
          event.clientY
        ),
        event.altKey
      );

    renderGuides();
  }
}

function pointerInsideStage(clientX, clientY) {
  const rect =
    stage.getBoundingClientRect();

  return (
    clientX >= rect.left &&
    clientX <= rect.right &&
    clientY >= rect.top &&
    clientY <= rect.bottom
  );
}

function finishGuidePointerDrag(event) {
  window.removeEventListener(
    "pointermove",
    handleGuidePointerMove
  );

  if (!guideDrag) return;

  const drag =
    guideDrag;

  guideDrag = null;

  drag.preview?.remove();
  drag.line?.classList.remove(
    "dragging"
  );

  const inside =
    pointerInsideStage(
      event.clientX,
      event.clientY
    );

  if (drag.type === "new") {
    if (inside) {
      const position =
        snapGuidePositionToRuler(
          guideDocumentPositionFromClient(
            drag.orientation,
            event.clientX,
            event.clientY
          ),
          event.altKey
        );

      documentGuides.push({
        id:
          `guide-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        orientation:
          drag.orientation,
        position
      });

      renderGuides();

      recordHistory({
        label:
          drag.orientation === "vertical"
            ? "Vertical Guide Added"
            : "Horizontal Guide Added",
        detail:
          `${Math.round(position * 100) / 100} px`
      });
    }
  } else if (
    drag.type === "existing"
  ) {
    if (!inside) {
      documentGuides =
        documentGuides.filter(
          guide =>
            guide.id !==
            drag.guide.id
        );

      renderGuides();

      recordHistory({
        label: "Guide Removed",
        detail:
          drag.guide.orientation === "vertical"
            ? "Vertical guide removed"
            : "Horizontal guide removed"
      });
    } else if (
      Math.abs(
        drag.guide.position -
        drag.originalPosition
      ) > 0.0001
    ) {
      renderGuides();

      recordHistory({
        label: "Guide Moved",
        detail:
          `${Math.round(drag.guide.position * 100) / 100} px`
      });
    } else {
      renderGuides();
    }
  }
}

function setGuidesVisible(visible) {
  guidesVisible =
    Boolean(visible);

  renderGuides();
}

function setGuidesLocked(locked) {
  guidesLocked =
    Boolean(locked);

  renderGuides();
}

function clearGuides() {
  if (!documentGuides.length) {
    return;
  }

  const count =
    documentGuides.length;

  documentGuides = [];
  renderGuides();

  recordHistory({
    label: "Guides Cleared",
    detail:
      `${count} guide${count === 1 ? "" : "s"} removed`
  });
}

function preferredRulerStep() {
  const targetPx = 70;
  const rawUnits = targetPx / Math.max(zoom, 0.05);
  const exponent = Math.floor(Math.log10(rawUnits));
  const base = 10 ** exponent;
  const normalized = rawUnits / base;

  let multiplier = 1;

  if (normalized > 5) {
    multiplier = 10;
  } else if (normalized > 2) {
    multiplier = 5;
  } else if (normalized > 1) {
    multiplier = 2;
  }

  return multiplier * base;
}

function documentPointToClient(x, y) {
  const point = svg.createSVGPoint();
  point.x = x;
  point.y = y;

  const matrix = svg.getScreenCTM();

  if (!matrix) {
    return { x, y };
  }

  const transformed = point.matrixTransform(matrix);

  return {
    x: transformed.x,
    y: transformed.y
  };
}

function setupRulerCanvas(canvas) {
  if (!canvas) return null;

  const rect = canvas.getBoundingClientRect();
  const ratio = Math.max(1, window.devicePixelRatio || 1);
  const width = Math.max(1, Math.round(rect.width * ratio));
  const height = Math.max(1, Math.round(rect.height * ratio));

  if (canvas.width !== width) {
    canvas.width = width;
  }

  if (canvas.height !== height) {
    canvas.height = height;
  }

  const context = canvas.getContext("2d");

  if (!context) return null;

  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, rect.width, rect.height);

  return {
    context,
    rect
  };
}

function rulerPalette() {
  const themePalette =
    applicationThemeRulerPalette();

  if (themePalette) {
    return themePalette;
  }

  const styles = getComputedStyle(document.documentElement);

  return {
    background:
      styles.getPropertyValue("--ui-bg-1").trim() ||
      "#202024",
    border:
      styles.getPropertyValue("--ui-border").trim() ||
      "#3c3c42",
    text:
      styles.getPropertyValue("--ui-text-muted").trim() ||
      "#a1a1aa",
    tick:
      styles.getPropertyValue("--ui-text-dim").trim() ||
      "#777780",
    zero:
      styles.getPropertyValue("--accent").trim() ||
      "#8b5cf6"
  };
}

function drawHorizontalRuler() {
  const setup = setupRulerCanvas(horizontalRuler);
  if (!setup) return;

  const { context, rect } = setup;
  const palette = rulerPalette();
  const stageRect = stage.getBoundingClientRect();
  const step = preferredRulerStep();

  context.fillStyle = palette.background;
  context.fillRect(0, 0, rect.width, rect.height);

  context.strokeStyle = palette.border;
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(0, rect.height - 0.5);
  context.lineTo(rect.width, rect.height - 0.5);
  context.stroke();

  const leftClient = rect.left;
  const rightClient = rect.right;
  const p0 = pointerPosition({
    clientX: leftClient,
    clientY: stageRect.top + stageRect.height / 2
  });
  const p1 = pointerPosition({
    clientX: rightClient,
    clientY: stageRect.top + stageRect.height / 2
  });

  const minX = Math.min(p0.x, p1.x);
  const maxX = Math.max(p0.x, p1.x);
  const first = Math.floor(minX / step) * step;

  context.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.textBaseline = "top";

  for (let value = first; value <= maxX + step; value += step) {
    const client = documentPointToClient(value, 0);
    const x = client.x - rect.left;

    if (x < -2 || x > rect.width + 2) continue;

    const isZero = Math.abs(value) < step * 0.001;

    context.strokeStyle = isZero ? palette.zero : palette.tick;
    context.fillStyle = isZero ? palette.zero : palette.text;
    context.lineWidth = 1;

    context.beginPath();
    context.moveTo(x + 0.5, rect.height);
    context.lineTo(x + 0.5, rect.height - 8);
    context.stroke();

    const halfStep = step / 2;

    if (halfStep > 0) {
      const halfClient = documentPointToClient(value + halfStep, 0);
      const halfX = halfClient.x - rect.left;

      if (halfX >= 0 && halfX <= rect.width) {
        context.strokeStyle = palette.tick;
        context.beginPath();
        context.moveTo(halfX + 0.5, rect.height);
        context.lineTo(halfX + 0.5, rect.height - 4);
        context.stroke();
      }
    }

    const label =
      String(Math.round(value * 1000) / 1000);

    const labelWidth =
      context.measureText(label).width;

    const labelX =
      Math.max(
        3,
        Math.min(
          x + 3,
          rect.width - labelWidth - 3
        )
      );

    context.fillText(
      label,
      labelX,
      2
    );
  }
}

function drawVerticalRuler() {
  const setup = setupRulerCanvas(verticalRuler);
  if (!setup) return;

  const { context, rect } = setup;
  const palette = rulerPalette();
  const stageRect = stage.getBoundingClientRect();
  const step = preferredRulerStep();

  context.fillStyle = palette.background;
  context.fillRect(0, 0, rect.width, rect.height);

  context.strokeStyle = palette.border;
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(rect.width - 0.5, 0);
  context.lineTo(rect.width - 0.5, rect.height);
  context.stroke();

  const p0 = pointerPosition({
    clientX: stageRect.left + stageRect.width / 2,
    clientY: rect.top
  });
  const p1 = pointerPosition({
    clientX: stageRect.left + stageRect.width / 2,
    clientY: rect.bottom
  });

  const minY = Math.min(p0.y, p1.y);
  const maxY = Math.max(p0.y, p1.y);
  const first = Math.floor(minY / step) * step;

  context.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
  context.textBaseline = "middle";

  for (let value = first; value <= maxY + step; value += step) {
    const client = documentPointToClient(0, value);
    const y = client.y - rect.top;

    if (y < -2 || y > rect.height + 2) continue;

    const isZero = Math.abs(value) < step * 0.001;

    context.strokeStyle = isZero ? palette.zero : palette.tick;
    context.fillStyle = isZero ? palette.zero : palette.text;
    context.lineWidth = 1;

    context.beginPath();
    context.moveTo(rect.width, y + 0.5);
    context.lineTo(rect.width - 8, y + 0.5);
    context.stroke();

    const halfStep = step / 2;

    if (halfStep > 0) {
      const halfClient = documentPointToClient(0, value + halfStep);
      const halfY = halfClient.y - rect.top;

      if (halfY >= 0 && halfY <= rect.height) {
        context.strokeStyle = palette.tick;
        context.beginPath();
        context.moveTo(rect.width, halfY + 0.5);
        context.lineTo(rect.width - 4, halfY + 0.5);
        context.stroke();
      }
    }

    const label =
      String(Math.round(value * 1000) / 1000);

    const labelWidth =
      context.measureText(label).width;

    const labelY =
      Math.max(
        labelWidth + 4,
        Math.min(
          y,
          rect.height - 4
        )
      );

    context.save();

    /*
     * Anchor vertical ruler text just inside the left edge and use a
     * top baseline before rotation. This makes the glyph body extend
     * inward across the ruler instead of being clipped outside it.
     */
    context.textBaseline = "top";
    context.textAlign = "left";
    context.translate(3, labelY);
    context.rotate(-Math.PI / 2);
    context.fillText(
      label,
      0,
      0
    );
    context.restore();
  }
}

function renderRulers() {
  if (!rulersVisible || !stage.classList.contains("rulers-visible")) {
    return;
  }

  drawHorizontalRuler();
  drawVerticalRuler();
}

function updateRulerToggleUi() {
  stage.classList.toggle("rulers-visible", rulersVisible);

  if (rulersMenuItem) {
    const check = rulersMenuItem.querySelector(".snap-check");

    if (check) {
      check.textContent = rulersVisible ? "✓" : "";
    }

    rulersMenuItem.setAttribute(
      "aria-pressed",
      rulersVisible ? "true" : "false"
    );
  }

  requestAnimationFrame(() => {
    renderRulers();
    positionSelectionQuickMenu();
  });
}

function setRulersVisible(visible) {
  rulersVisible = Boolean(visible);

  try {
    localStorage.setItem(
      RULER_PREF_KEY,
      rulersVisible ? "true" : "false"
    );
  } catch {
    // Ignore unavailable browser storage.
  }

  updateRulerToggleUi();
}

function initializeRulers() {
  try {
    const saved = localStorage.getItem(RULER_PREF_KEY);

    if (saved === "false") {
      rulersVisible = false;
    }
  } catch {
    // Keep default visible state.
  }

  updateRulerToggleUi();
}

function applyZoomTransform() {
  artboardWrap.style.transform =
    `translate(${zoomPanX}px, ${zoomPanY}px) scale(${zoom})`;

  document.querySelector("#zoomLabel").textContent =
    `${Math.round(zoom * 100)}%`;

  if (!switchingCanvasDocument) {
    const document = activeCanvasDocument();

    if (document) {
      document.zoom = zoom;
      document.panX = zoomPanX;
      document.panY = zoomPanY;
    }
  }

  requestAnimationFrame(() => {
    positionSelectionQuickMenu();
    if (activeTextEdit) positionTextEditorOverlay(activeTextEdit);
    renderRulers();
    renderGuides();
  });
}

function setZoom(value) {
  zoom = Math.max(0.3, Math.min(4, value));
  applyZoomTransform();
  scheduleAutosave();
}

function zoomAtCursor(clientX, clientY, nextZoom) {
  const clampedZoom = Math.max(0.3, Math.min(4, nextZoom));

  if (Math.abs(clampedZoom - zoom) < 0.0001) return;

  /*
   * With transform-origin at the artboard center:
   * screenPoint = baseCenter + pan + zoom * localOffset.
   * Solve for the new pan so the cursor's local point remains fixed.
   */
  const rect = artboardWrap.getBoundingClientRect();
  const transformedCenterX = rect.left + rect.width / 2;
  const transformedCenterY = rect.top + rect.height / 2;
  const baseCenterX = transformedCenterX - zoomPanX;
  const baseCenterY = transformedCenterY - zoomPanY;

  const localScreenX = clientX - baseCenterX - zoomPanX;
  const localScreenY = clientY - baseCenterY - zoomPanY;
  const ratio = clampedZoom / zoom;

  zoomPanX =
    clientX -
    baseCenterX -
    localScreenX * ratio;

  zoomPanY =
    clientY -
    baseCenterY -
    localScreenY * ratio;

  zoom = clampedZoom;
  applyZoomTransform();
}

const stage = document.querySelector("#stage");
const horizontalRuler = document.querySelector("#horizontalRuler");
const verticalRuler = document.querySelector("#verticalRuler");
const rulersMenuItem = document.querySelector("#rulersMenuItem");
const guidesMenuItem = document.querySelector("#guidesMenuItem");
const lockGuidesMenuItem = document.querySelector("#lockGuidesMenuItem");
const guideOverlay = document.querySelector("#guideOverlay");
let rulersVisible = true;
const RULER_PREF_KEY = "vectorStudio.rulersVisible";

window.addEventListener("resize", () => {
  requestAnimationFrame(() => {
    renderRulers();
    renderGuides();
  });
});

horizontalRuler.addEventListener(
  "pointerdown",
  event => {
    beginNewGuideDrag(
      "horizontal",
      event
    );
  }
);

verticalRuler.addEventListener(
  "pointerdown",
  event => {
    beginNewGuideDrag(
      "vertical",
      event
    );
  }
);

stage.addEventListener(
  "wheel",
  event => {
    event.preventDefault();

    /*
     * Exponential scaling feels smooth for both mouse wheels and trackpads.
     * Scrolling up zooms in; scrolling down zooms out.
     */
    const factor = Math.exp(-event.deltaY * 0.0015);

    zoomAtCursor(
      event.clientX,
      event.clientY,
      zoom * factor
    );
  },
  { passive: false }
);

document.querySelector("#zoomIn").addEventListener(
  "click",
  () => setZoom(zoom + 0.1)
);

document.querySelector("#zoomOut").addEventListener(
  "click",
  () => setZoom(zoom - 0.1)
);

document.querySelector("#zoomFit").addEventListener(
  "click",
  () => {
    zoomPanX = 0;
    zoomPanY = 0;
    setZoom(1);
  }
);



function isRasterImageElement(
  element
) {
  return Boolean(
    element &&
    element.tagName === "image" &&
    element.dataset.imageObject ===
      "true"
  );
}

function imageHref(
  element
) {
  return (
    element?.getAttribute("href") ||
    element?.getAttributeNS(
      "http://www.w3.org/1999/xlink",
      "href"
    ) ||
    ""
  );
}

function readFileAsDataURL(
  file
) {
  return new Promise(
    (
      resolve,
      reject
    ) => {
      const reader =
        new FileReader();

      reader.addEventListener(
        "load",
        () =>
          resolve(
            String(
              reader.result ||
              ""
            )
          )
      );

      reader.addEventListener(
        "error",
        () =>
          reject(
            reader.error ||
            new Error(
              "Could not read image."
            )
          )
      );

      reader.readAsDataURL(
        file
      );
    }
  );
}

function loadBrowserImage(
  source
) {
  return new Promise(
    (
      resolve,
      reject
    ) => {
      const image =
        new Image();

      image.addEventListener(
        "load",
        () =>
          resolve(image),
        { once: true }
      );

      image.addEventListener(
        "error",
        () =>
          reject(
            new Error(
              "Could not decode image."
            )
          ),
        { once: true }
      );

      image.src = source;
    }
  );
}

async function importRasterImageFile(
  file
) {
  if (!file) return null;

  if (
    !String(
      file.type ||
      ""
    ).startsWith(
      "image/"
    )
  ) {
    throw new Error(
      "Please choose an image file."
    );
  }

  const source =
    await readFileAsDataURL(
      file
    );

  const browserImage =
    await loadBrowserImage(
      source
    );

  const naturalWidth =
    Math.max(
      1,
      Number(
        browserImage.naturalWidth ||
        browserImage.width ||
        1
      )
    );

  const naturalHeight =
    Math.max(
      1,
      Number(
        browserImage.naturalHeight ||
        browserImage.height ||
        1
      )
    );

  const maximumWidth =
    canvasWidth * 0.7;

  const maximumHeight =
    canvasHeight * 0.7;

  const scale =
    Math.min(
      1,
      maximumWidth /
        naturalWidth,
      maximumHeight /
        naturalHeight
    );

  const width =
    naturalWidth * scale;

  const height =
    naturalHeight * scale;

  const element =
    createBaseElement(
      "image"
    );

  element.dataset.imageObject =
    "true";

  element.dataset.name =
    file.name
      ? file.name.replace(
          /\.[^.]+$/,
          ""
        )
      : `Image ${objectCounter}`;

  element.dataset.imageMime =
    file.type ||
    "image/png";

  element.dataset.imageNaturalWidth =
    String(
      naturalWidth
    );

  element.dataset.imageNaturalHeight =
    String(
      naturalHeight
    );

  element.dataset.imageCrop =
    JSON.stringify(
      defaultImageCrop()
    );

  element.dataset.scaleX =
    "1";

  element.dataset.scaleY =
    "1";

  element.setAttribute(
    "href",
    source
  );

  element.setAttribute(
    "x",
    (canvasWidth - width) / 2
  );

  element.setAttribute(
    "y",
    (canvasHeight - height) / 2
  );

  element.setAttribute(
    "width",
    width
  );

  element.setAttribute(
    "height",
    height
  );

  element.setAttribute(
    "preserveAspectRatio",
    "none"
  );

  element.setAttribute(
    "fill",
    "none"
  );

  element.setAttribute(
    "stroke",
    "none"
  );

  element.removeAttribute(
    "vector-effect"
  );

  art.appendChild(
    element
  );

  ensureImageCropClip(
    element
  );

  setSelection(
    [element],
    element
  );

  setTool(
    "select"
  );

  renderLayers();

  recordHistory({
    label:
      "Image Imported",
    detail:
      `${Math.round(width)} × ${Math.round(height)} px`
  });

  toolStatus.textContent =
    `Imported ${file.name || "image"}`;

  return element;
}

function openImagePicker() {
  imageFileInput.value =
    "";

  imageFileInput.click();
}


function defaultImageCrop() {
  return {
    left: 0,
    top: 0,
    right: 1,
    bottom: 1
  };
}

function normalizedImageCrop(
  crop
) {
  const source =
    crop &&
    typeof crop ===
      "object"
      ? crop
      : defaultImageCrop();

  let left =
    Math.max(
      0,
      Math.min(
        0.95,
        Number(source.left) || 0
      )
    );

  let top =
    Math.max(
      0,
      Math.min(
        0.95,
        Number(source.top) || 0
      )
    );

  let right =
    Math.max(
      0.05,
      Math.min(
        1,
        Number(source.right) || 1
      )
    );

  let bottom =
    Math.max(
      0.05,
      Math.min(
        1,
        Number(source.bottom) || 1
      )
    );

  if (
    right - left <
    0.05
  ) {
    right =
      Math.min(
        1,
        left + 0.05
      );

    left =
      Math.max(
        0,
        right - 0.05
      );
  }

  if (
    bottom - top <
    0.05
  ) {
    bottom =
      Math.min(
        1,
        top + 0.05
      );

    top =
      Math.max(
        0,
        bottom - 0.05
      );
  }

  return {
    left,
    top,
    right,
    bottom
  };
}

function imageCropForElement(
  element
) {
  if (
    !isRasterImageElement(
      element
    )
  ) {
    return defaultImageCrop();
  }

  try {
    return normalizedImageCrop(
      JSON.parse(
        element.dataset.imageCrop ||
        "{}"
      )
    );
  } catch {
    return defaultImageCrop();
  }
}

function imageCropLocalBounds(
  element,
  crop =
    imageCropForElement(
      element
    )
) {
  const x =
    Number(
      element.getAttribute("x") ||
      0
    );

  const y =
    Number(
      element.getAttribute("y") ||
      0
    );

  const width =
    Number(
      element.getAttribute("width") ||
      0
    );

  const height =
    Number(
      element.getAttribute("height") ||
      0
    );

  const normalized =
    normalizedImageCrop(
      crop
    );

  return {
    left:
      x +
      width *
      normalized.left,
    top:
      y +
      height *
      normalized.top,
    right:
      x +
      width *
      normalized.right,
    bottom:
      y +
      height *
      normalized.bottom,
    width:
      width *
      (
        normalized.right -
        normalized.left
      ),
    height:
      height *
      (
        normalized.bottom -
        normalized.top
      )
  };
}

function imageCropClipId(
  element
) {
  if (
    !element.dataset.imageCropClipId
  ) {
    element.dataset.imageCropClipId =
      `image-crop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  return (
    element.dataset.imageCropClipId
  );
}

function removeImageCropClip(
  element
) {
  if (!element) return;

  const id =
    element.dataset.imageCropClipId;

  if (id) {
    paintDefs
      .querySelector(
        `#${CSS.escape(id)}`
      )
      ?.remove();
  }

  element.removeAttribute(
    "clip-path"
  );
}

function ensureImageCropClip(
  element,
  crop =
    imageCropForElement(
      element
    )
) {
  if (
    !isRasterImageElement(
      element
    )
  ) {
    return;
  }

  const normalized =
    normalizedImageCrop(
      crop
    );

  const isFull =
    normalized.left <=
      0.00001 &&
    normalized.top <=
      0.00001 &&
    normalized.right >=
      0.99999 &&
    normalized.bottom >=
      0.99999;

  if (isFull) {
    removeImageCropClip(
      element
    );
    return;
  }

  const id =
    imageCropClipId(
      element
    );

  paintDefs
    .querySelector(
      `#${CSS.escape(id)}`
    )
    ?.remove();

  const clip =
    document.createElementNS(
      SVG_NS,
      "clipPath"
    );

  clip.id = id;
  clip.setAttribute(
    "clipPathUnits",
    "userSpaceOnUse"
  );

  const bounds =
    imageCropLocalBounds(
      element,
      normalized
    );

  const rect =
    document.createElementNS(
      SVG_NS,
      "rect"
    );

  rect.setAttribute(
    "x",
    bounds.left
  );

  rect.setAttribute(
    "y",
    bounds.top
  );

  rect.setAttribute(
    "width",
    bounds.width
  );

  rect.setAttribute(
    "height",
    bounds.height
  );

  clip.appendChild(
    rect
  );

  paintDefs.appendChild(
    clip
  );

  element.setAttribute(
    "clip-path",
    `url(#${id})`
  );
}

function restoreImageCropClips() {
  art
    .querySelectorAll(
      'image[data-image-object="true"][data-image-crop]'
    )
    .forEach(
      element =>
        ensureImageCropClip(
          element
        )
    );
}

function cropPointSet(
  element,
  crop =
    imageCropForElement(
      element
    )
) {
  const bounds =
    imageCropLocalBounds(
      element,
      crop
    );

  const local = {
    nw: {
      x: bounds.left,
      y: bounds.top
    },
    n: {
      x:
        (
          bounds.left +
          bounds.right
        ) / 2,
      y: bounds.top
    },
    ne: {
      x: bounds.right,
      y: bounds.top
    },
    e: {
      x: bounds.right,
      y:
        (
          bounds.top +
          bounds.bottom
        ) / 2
    },
    se: {
      x: bounds.right,
      y: bounds.bottom
    },
    s: {
      x:
        (
          bounds.left +
          bounds.right
        ) / 2,
      y: bounds.bottom
    },
    sw: {
      x: bounds.left,
      y: bounds.bottom
    },
    w: {
      x: bounds.left,
      y:
        (
          bounds.top +
          bounds.bottom
        ) / 2
    }
  };

  const canvas = {};

  Object.entries(
    local
  ).forEach(
    (
      [
        key,
        point
      ]
    ) => {
      canvas[key] =
        canvasPointFromLocal(
          element,
          point.x,
          point.y
        );
    }
  );

  return {
    bounds,
    local,
    canvas
  };
}

function addImageCropHandle(
  point,
  handle
) {
  const size =
    13 / Math.max(
      zoom,
      0.3
    );

  const half =
    size / 2;

  const hitSize =
    22 / Math.max(
      zoom,
      0.3
    );

  const hit =
    svgEl(
      "rect",
      {
        x:
          point.x -
          hitSize / 2,
        y:
          point.y -
          hitSize / 2,
        width:
          hitSize,
        height:
          hitSize,
        class:
          "image-crop-handle-hit",
        "data-image-crop-handle":
          handle,
        "aria-label":
          `Crop ${handle}`
      }
    );

  selectionOverlay.appendChild(
    hit
  );

  const isCorner =
    [
      "nw",
      "ne",
      "se",
      "sw"
    ].includes(
      handle
    );

  if (isCorner) {
    const sx =
      handle.includes("w")
        ? 1
        : -1;

    const sy =
      handle.includes("n")
        ? 1
        : -1;

    const d = [
      `M ${point.x + sx * size} ${point.y}`,
      `L ${point.x} ${point.y}`,
      `L ${point.x} ${point.y + sy * size}`
    ].join(" ");

    selectionOverlay.appendChild(
      svgEl(
        "path",
        {
          d,
          class:
            `image-crop-corner-bracket image-crop-handle-${handle}`,
          "pointer-events":
            "none"
        }
      )
    );

    return;
  }

  const horizontal =
    handle === "n" ||
    handle === "s";

  selectionOverlay.appendChild(
    svgEl(
      "line",
      horizontal
        ? {
            x1:
              point.x - half,
            y1:
              point.y,
            x2:
              point.x + half,
            y2:
              point.y,
            class:
              `image-crop-edge-grip image-crop-handle-${handle}`,
            "pointer-events":
              "none"
          }
        : {
            x1:
              point.x,
            y1:
              point.y - half,
            x2:
              point.x,
            y2:
              point.y + half,
            class:
              `image-crop-edge-grip image-crop-handle-${handle}`,
            "pointer-events":
              "none"
          }
    )
  );
}

function drawImageCropControls(
  element
) {
  if (
    imageCropTarget !==
      element ||
    !imageCropDraft
  ) {
    return;
  }

  const fullX =
    Number(
      element.getAttribute("x") ||
      0
    );

  const fullY =
    Number(
      element.getAttribute("y") ||
      0
    );

  const fullWidth =
    Number(
      element.getAttribute("width") ||
      0
    );

  const fullHeight =
    Number(
      element.getAttribute("height") ||
      0
    );

  const fullCorners =
    [
      canvasPointFromLocal(
        element,
        fullX,
        fullY
      ),
      canvasPointFromLocal(
        element,
        fullX + fullWidth,
        fullY
      ),
      canvasPointFromLocal(
        element,
        fullX + fullWidth,
        fullY + fullHeight
      ),
      canvasPointFromLocal(
        element,
        fullX,
        fullY + fullHeight
      )
    ];

  selectionOverlay.appendChild(
    svgEl(
      "polygon",
      {
        points:
          fullCorners
            .map(
              point =>
                `${point.x},${point.y}`
            )
            .join(" "),
        class:
          "image-crop-original-outline"
      }
    )
  );

  const points =
    cropPointSet(
      element,
      imageCropDraft
    );

  const cropCorners = [
    points.canvas.nw,
    points.canvas.ne,
    points.canvas.se,
    points.canvas.sw
  ];

  const shadePath =
    [
      `M ${fullCorners[0].x} ${fullCorners[0].y}`,
      `L ${fullCorners[1].x} ${fullCorners[1].y}`,
      `L ${fullCorners[2].x} ${fullCorners[2].y}`,
      `L ${fullCorners[3].x} ${fullCorners[3].y}`,
      "Z",
      `M ${cropCorners[0].x} ${cropCorners[0].y}`,
      `L ${cropCorners[3].x} ${cropCorners[3].y}`,
      `L ${cropCorners[2].x} ${cropCorners[2].y}`,
      `L ${cropCorners[1].x} ${cropCorners[1].y}`,
      "Z"
    ].join(" ");

  selectionOverlay.appendChild(
    svgEl(
      "path",
      {
        d: shadePath,
        class:
          "image-crop-outside-shade",
        "fill-rule":
          "evenodd",
        "pointer-events":
          "none"
      }
    )
  );

  selectionOverlay.appendChild(
    svgEl(
      "polygon",
      {
        points:
          cropCorners
            .map(
              point =>
                `${point.x},${point.y}`
            )
            .join(" "),
        class:
          "image-crop-frame-overlay"
      }
    )
  );

  [
    "nw",
    "n",
    "ne",
    "e",
    "se",
    "s",
    "sw",
    "w"
  ].forEach(
    handle =>
      addImageCropHandle(
        points.canvas[
          handle
        ],
        handle
      )
  );
}

function beginImageCrop(
  element = selected
) {
  if (
    !isRasterImageElement(
      element
    )
  ) {
    return false;
  }

  imageCropTarget =
    element;

  imageCropOriginal =
    imageCropForElement(
      element
    );

  imageCropDraft = {
    ...imageCropOriginal
  };

  imageCropDrag =
    null;

  ensureImageCropClip(
    element,
    imageCropDraft
  );

  drawSelection();

  toolStatus.textContent =
    "Crop Image: drag crop handles, then choose Done";

  return true;
}

function cancelImageCrop() {
  if (
    !imageCropTarget
  ) {
    return;
  }

  ensureImageCropClip(
    imageCropTarget,
    imageCropOriginal ||
      defaultImageCrop()
  );

  imageCropTarget =
    null;

  imageCropDraft =
    null;

  imageCropOriginal =
    null;

  imageCropDrag =
    null;

  drawSelection();

  toolStatus.textContent =
    "Crop cancelled";
}

function resetImageCrop() {
  if (
    !imageCropTarget
  ) {
    return;
  }

  imageCropDraft =
    defaultImageCrop();

  ensureImageCropClip(
    imageCropTarget,
    imageCropDraft
  );

  drawSelection();
}

function commitImageCrop() {
  const element =
    imageCropTarget;

  if (
    !element ||
    !imageCropDraft
  ) {
    return;
  }

  const crop =
    normalizedImageCrop(
      imageCropDraft
    );

  const was =
    JSON.stringify(
      imageCropOriginal ||
      defaultImageCrop()
    );

  const now =
    JSON.stringify(
      crop
    );

  const nextBounds =
    imageCropLocalBounds(
      element,
      crop
    );

  const nextCenter = {
    x:
      nextBounds.left +
      nextBounds.width / 2,
    y:
      nextBounds.top +
      nextBounds.height / 2
  };

  /*
   * Capture where the new crop center currently appears while the object is
   * still using the previous crop center as its transform origin. Once the
   * crop is committed, editableLocalBounds/getLocalCenter switch to the new
   * visible crop bounds. Compensating translation keeps the artwork from
   * jumping even if it was already scaled or rotated.
   */
  const preservedCenter =
    canvasPointFromLocal(
      element,
      nextCenter.x,
      nextCenter.y
    );

  element.dataset.imageCrop =
    now;

  ensureImageCropClip(
    element,
    crop
  );

  applyObjectTransform(
    element
  );

  const movedCenter =
    canvasPointFromLocal(
      element,
      nextCenter.x,
      nextCenter.y
    );

  const translation =
    getTranslation(
      element
    );

  element.dataset.tx =
    String(
      translation.x +
      preservedCenter.x -
      movedCenter.x
    );

  element.dataset.ty =
    String(
      translation.y +
      preservedCenter.y -
      movedCenter.y
    );

  applyObjectTransform(
    element
  );

  imageCropTarget =
    null;

  imageCropDraft =
    null;

  imageCropOriginal =
    null;

  imageCropDrag =
    null;

  drawSelection();
  updateTransformPanel();
  renderLayers();

  if (was !== now) {
    recordHistory({
      label:
        "Image Crop Changed",
      detail:
        "Non-destructive crop bounds updated"
    });
  } else {
    scheduleAutosave();
  }

  toolStatus.textContent =
    "Image crop applied";
}

function beginImageCropHandleDrag(
  handle,
  point,
  pointerId
) {
  if (
    !imageCropTarget ||
    !imageCropDraft
  ) {
    return false;
  }

  const local =
    localPointFromCanvas(
      imageCropTarget,
      point
    );

  imageCropDrag = {
    handle,
    pointerId,
    start:
      local,
    original: {
      ...imageCropDraft
    }
  };

  return true;
}

function updateImageCropHandleDrag(
  point
) {
  if (
    !imageCropDrag ||
    !imageCropTarget
  ) {
    return false;
  }

  const element =
    imageCropTarget;

  const x =
    Number(
      element.getAttribute("x") ||
      0
    );

  const y =
    Number(
      element.getAttribute("y") ||
      0
    );

  const width =
    Math.max(
      1e-9,
      Number(
        element.getAttribute("width") ||
        0
      )
    );

  const height =
    Math.max(
      1e-9,
      Number(
        element.getAttribute("height") ||
        0
      )
    );

  const local =
    localPointFromCanvas(
      element,
      point
    );

  const nx =
    Math.max(
      0,
      Math.min(
        1,
        (
          local.x - x
        ) /
        width
      )
    );

  const ny =
    Math.max(
      0,
      Math.min(
        1,
        (
          local.y - y
        ) /
        height
      )
    );

  const next = {
    ...imageCropDrag.original
  };

  const minimum =
    0.05;

  const handle =
    imageCropDrag.handle;

  if (
    handle.includes("w")
  ) {
    next.left =
      Math.min(
        nx,
        next.right -
          minimum
      );
  }

  if (
    handle.includes("e")
  ) {
    next.right =
      Math.max(
        nx,
        next.left +
          minimum
      );
  }

  if (
    handle.includes("n")
  ) {
    next.top =
      Math.min(
        ny,
        next.bottom -
          minimum
      );
  }

  if (
    handle.includes("s")
  ) {
    next.bottom =
      Math.max(
        ny,
        next.top +
          minimum
      );
  }

  if (handle === "w") {
    next.left =
      Math.min(
        nx,
        next.right -
          minimum
      );
  }

  if (handle === "e") {
    next.right =
      Math.max(
        nx,
        next.left +
          minimum
      );
  }

  if (handle === "n") {
    next.top =
      Math.min(
        ny,
        next.bottom -
          minimum
      );
  }

  if (handle === "s") {
    next.bottom =
      Math.max(
        ny,
        next.top +
          minimum
      );
  }

  imageCropDraft =
    normalizedImageCrop(
      next
    );

  ensureImageCropClip(
    element,
    imageCropDraft
  );

  drawSelection();

  return true;
}

function endImageCropHandleDrag() {
  if (!imageCropDrag) {
    return false;
  }

  imageCropDrag =
    null;

  return true;
}

imageFileInput.addEventListener(
  "change",
  async () => {
    const file =
      imageFileInput.files?.[0];

    if (!file) return;

    try {
      await importRasterImageFile(
        file
      );
    } catch (error) {
      console.error(error);

      alert(
        error.message ||
        "Could not import this image."
      );
    }
  }
);


/* ---------------- SAVE / OPEN PROJECT ---------------- */

function serializeElementForProject(element) {
  const data = {
    tag: element.tagName,
    attributes: {},
    dataset: { ...element.dataset }
  };

  [...element.attributes].forEach(attr => {
    if (attr.name !== "data-object" && !attr.name.startsWith("data-")) {
      data.attributes[attr.name] = attr.value;
    }
  });

  if (element._anchors) {
    data.anchors = element._anchors.map(anchor => ({ ...anchor }));
  }

  if (isGroup(element)) {
    data.children = [...element.children].map(
      serializeElementForProject
    );
  } else if (
    element.dataset.compoundShape === "true" ||
    element.tagName === "text"
  ) {
    data.innerHTML = element.innerHTML;
  }

  return data;
}

function canvasDocumentById(id) {
  return canvasDocuments.find(document => document.id === id) || null;
}

function activeCanvasDocument() {
  return canvasDocumentById(activeCanvasDocumentId);
}

function displayCanvasDocumentTitle(document) {
  return (
    document?.title ||
    document?.filename?.replace(/\.vgs$/i, "") ||
    "Untitled"
  );
}

function blankCanvasProject() {
  return {
    format: "vector-studio-project",
    version: 1,
    document: {
      width: 960,
      height: 640,
      backgroundColor: "#ffffff",
      transparent: false,
      snapping: { ...snapSettings },
      guides: [],
      guidesVisible: true,
      guidesLocked: false,
      customGoogleFonts:
        customGoogleFontsForProject(),
      geometryConstraints:
        documentGeometryConstraints.map(
          constraint =>
            JSON.parse(
              JSON.stringify(
                constraint
              )
            )
        ),
      patternSwatches:
        patternSwatches.map(
          swatch => ({
            ...swatch
          })
        ),
      artBrushPresets:
        artBrushPresets.map(
          preset => ({
            ...preset
          })
        ),
      perspective2:
        normalizePerspective2State(
          perspective2State
        )
    },
    objects: []
  };
}

function saveActiveCanvasDocumentState() {
  const document = activeCanvasDocument();

  if (!document || switchingCanvasDocument) return;

  document.project = serializeProject();
  document.filename = currentProjectName;
  document.undoHistory = [...undoHistory];
  document.redoHistory = [...redoHistory];
  document.undoHistoryMeta = [...undoHistoryMeta];
  document.redoHistoryMeta = [...redoHistoryMeta];
  document.zoom = zoom;
  document.panX = zoomPanX;
  document.panY = zoomPanY;
}


function autosaveHistoryTail(
  values,
  limit =
    AUTOSAVE_HISTORY_LIMIT + 1
) {
  if (!Array.isArray(values)) {
    return [];
  }

  return values.slice(
    -limit
  );
}

function autosaveDocumentData(
  document
) {
  return {
    id: document.id,
    title: document.title,
    filename: document.filename,
    project:
      JSON.parse(
        JSON.stringify(
          document.project ||
          blankCanvasProject()
        )
      ),
    undoHistory:
      autosaveHistoryTail(
        document.undoHistory
      ),
    redoHistory:
      autosaveHistoryTail(
        document.redoHistory,
        AUTOSAVE_HISTORY_LIMIT
      ),
    undoHistoryMeta:
      autosaveHistoryTail(
        document.undoHistoryMeta
      ),
    redoHistoryMeta:
      autosaveHistoryTail(
        document.redoHistoryMeta,
        AUTOSAVE_HISTORY_LIMIT
      ),
    zoom:
      Number(document.zoom) || 1,
    panX:
      Number(document.panX) || 0,
    panY:
      Number(document.panY) || 0
  };
}

function buildAutosaveSession() {
  saveActiveCanvasDocumentState();

  return {
    format:
      "vector-studio-autosave",
    version: 1,
    savedAt:
      new Date().toISOString(),
    activeCanvasDocumentId,
    canvasDocumentCounter,
    documents:
      canvasDocuments.map(
        autosaveDocumentData
      )
  };
}

function writeAutosaveNow() {
  if (
    autosaveRestoring ||
    switchingCanvasDocument
  ) {
    return false;
  }

  try {
    const payload =
      buildAutosaveSession();

    if (!payload.documents.length) {
      return false;
    }

    localStorage.setItem(
      AUTOSAVE_STORAGE_KEY,
      JSON.stringify(payload)
    );

    return true;
  } catch (error) {
    console.warn(
      "Vector Studio autosave could not be written.",
      error
    );

    return false;
  }
}

function scheduleAutosave(
  delay = 350
) {
  if (
    autosaveRestoring
  ) {
    return;
  }

  if (autosaveTimer) {
    clearTimeout(
      autosaveTimer
    );
  }

  autosaveTimer =
    setTimeout(
      () => {
        autosaveTimer = null;
        writeAutosaveNow();
      },
      delay
    );
}

function validAutosaveProject(
  project
) {
  return Boolean(
    project &&
    project.format ===
      "vector-studio-project" &&
    project.document &&
    Array.isArray(
      project.objects
    )
  );
}

function normalizeAutosaveDocument(
  data,
  index
) {
  if (
    !data ||
    !validAutosaveProject(
      data.project
    )
  ) {
    return null;
  }

  const id =
    typeof data.id === "string" &&
    data.id
      ? data.id
      : `canvas-document-${index + 1}`;

  const filename =
    normalizeProjectFilename(
      data.filename ||
      data.title ||
      `Untitled ${index + 1}`
    );

  const undo =
    Array.isArray(
      data.undoHistory
    )
      ? [...data.undoHistory]
      : [];

  const undoMeta =
    Array.isArray(
      data.undoHistoryMeta
    )
      ? [...data.undoHistoryMeta]
      : [];

  if (!undo.length) {
    undo.push(
      JSON.stringify(
        data.project
      )
    );
  }

  while (
    undoMeta.length <
    undo.length
  ) {
    undoMeta.push(
      undoMeta.length === 0
        ? {
            label:
              "Restored Session",
            detail:
              "Recovered from local autosave"
          }
        : null
    );
  }

  return {
    id,
    title:
      String(
        data.title ||
        filename.replace(
          /\.vgs$/i,
          ""
        ) ||
        `Untitled ${index + 1}`
      ),
    filename,
    project:
      JSON.parse(
        JSON.stringify(
          data.project
        )
      ),
    undoHistory: undo,
    redoHistory:
      Array.isArray(
        data.redoHistory
      )
        ? [...data.redoHistory]
        : [],
    undoHistoryMeta:
      undoMeta,
    redoHistoryMeta:
      Array.isArray(
        data.redoHistoryMeta
      )
        ? [...data.redoHistoryMeta]
        : [],
    zoom:
      Number(data.zoom) || 1,
    panX:
      Number(data.panX) || 0,
    panY:
      Number(data.panY) || 0
  };
}

function restoreAutosaveSession() {
  let raw = null;

  try {
    raw =
      localStorage.getItem(
        AUTOSAVE_STORAGE_KEY
      );
  } catch (error) {
    console.warn(
      "Vector Studio autosave storage is unavailable.",
      error
    );
    return false;
  }

  if (!raw) return false;

  try {
    const payload =
      JSON.parse(raw);

    if (
      !payload ||
      payload.format !==
        "vector-studio-autosave" ||
      payload.version !== 1 ||
      !Array.isArray(
        payload.documents
      )
    ) {
      return false;
    }

    const restored =
      payload.documents
        .map(
          normalizeAutosaveDocument
        )
        .filter(Boolean);

    if (!restored.length) {
      return false;
    }

    autosaveRestoring = true;

    try {
      canvasDocuments =
        restored;

      closedCanvasDocuments =
        [];

      const numericIds =
        restored
          .map(document => {
            const match =
              String(document.id)
                .match(
                  /canvas-document-(\d+)/
                );

            return match
              ? Number(match[1])
              : 0;
          });

      canvasDocumentCounter =
        Math.max(
          Number(
            payload.canvasDocumentCounter
          ) || 0,
          restored.length,
          ...numericIds
        );

      const preferred =
        restored.find(
          document =>
            document.id ===
            payload.activeCanvasDocumentId
        ) ||
        restored[0];

      activeCanvasDocumentId =
        null;

      renderCanvasTabs();

      switchCanvasDocument(
        preferred.id
      );

      toolStatus.textContent =
        `Restored autosave • ${displayCanvasDocumentTitle(preferred)}`;
    } finally {
      autosaveRestoring =
        false;
    }

    return true;
  } catch (error) {
    console.warn(
      "Vector Studio autosave could not be restored.",
      error
    );

    return false;
  }
}

function clearAutosaveSession() {
  if (autosaveTimer) {
    clearTimeout(
      autosaveTimer
    );
    autosaveTimer = null;
  }

  try {
    localStorage.removeItem(
      AUTOSAVE_STORAGE_KEY
    );
  } catch (error) {
    console.warn(
      "Vector Studio autosave could not be cleared.",
      error
    );
  }
}


function createCanvasDocument(
  {
    project = blankCanvasProject(),
    title = null,
    filename = "untitled.vgs",
    activate = true
  } = {}
) {
  const document = {
    id: `canvas-document-${++canvasDocumentCounter}`,
    title:
      title ||
      filename.replace(/\.vgs$/i, "") ||
      `Untitled ${canvasDocumentCounter}`,
    filename: normalizeProjectFilename(filename),
    project: JSON.parse(JSON.stringify(project)),
    undoHistory: [JSON.stringify(project)],
    redoHistory: [],
    undoHistoryMeta: [{ label: "Initial State", detail: "Document created" }],
    redoHistoryMeta: [],
    zoom: 1,
    panX: 0,
    panY: 0
  };

  canvasDocuments.push(document);
  renderCanvasTabs();

  if (activate) {
    switchCanvasDocument(document.id);
  }

  scheduleAutosave();

  return document;
}

function switchCanvasDocument(id) {
  if (id === activeCanvasDocumentId) return;

  const next = canvasDocumentById(id);
  if (!next) return;

  saveActiveCanvasDocumentState();

  switchingCanvasDocument = true;
  historyRestoring = true;

  try {
    activeCanvasDocumentId = next.id;
    currentProjectName = next.filename || "untitled.vgs";

    loadProjectData(
      JSON.parse(JSON.stringify(next.project))
    );

    undoHistory = [...(next.undoHistory || [])];
    redoHistory = [...(next.redoHistory || [])];
    undoHistoryMeta = [...(next.undoHistoryMeta || [])];
    redoHistoryMeta = [...(next.redoHistoryMeta || [])];

    if (!undoHistory.length) {
      undoHistory = [projectSnapshotString()];
    }

    while (undoHistoryMeta.length < undoHistory.length) {
      undoHistoryMeta.push(
        undoHistoryMeta.length === 0
          ? { label: "Initial State", detail: "Document opened" }
          : null
      );
    }

    while (redoHistoryMeta.length < redoHistory.length) {
      redoHistoryMeta.push(null);
    }

    zoom = Number(next.zoom) || 1;
    zoomPanX = Number(next.panX) || 0;
    zoomPanY = Number(next.panY) || 0;

    applyZoomTransform();
  } finally {
    historyRestoring = false;
    switchingCanvasDocument = false;
  }

  updateHistoryControls();
  renderCanvasTabs();
  renderLayers();
  drawSelection();
  renderHistoryPanel();

  toolStatus.textContent =
    `Canvas: ${displayCanvasDocumentTitle(next)}`;

  scheduleAutosave();
}

function closeCanvasDocument(id) {
  const index = canvasDocuments.findIndex(
    document => document.id === id
  );

  if (index < 0) return;

  const wasActive = id === activeCanvasDocumentId;

  if (wasActive) {
    saveActiveCanvasDocumentState();
  }

  const closingDocument =
    canvasDocuments[index];

  closedCanvasDocuments.push({
    document: JSON.parse(
      JSON.stringify(closingDocument)
    ),
    index
  });

  if (closedCanvasDocuments.length > 20) {
    closedCanvasDocuments.shift();
  }

  canvasDocuments.splice(index, 1);

  if (!canvasDocuments.length) {
    activeCanvasDocumentId = null;
    createCanvasDocument({
      title: "Untitled",
      filename: "untitled.vgs",
      activate: true
    });
    return;
  }

  if (wasActive) {
    activeCanvasDocumentId = null;

    const next =
      canvasDocuments[Math.min(index, canvasDocuments.length - 1)];

    switchCanvasDocument(next.id);
  } else {
    renderCanvasTabs();
    scheduleAutosave();
  }
}

function beginCanvasTabRename(canvasDocument, tabElement) {
  const titleElement =
    tabElement.querySelector(".canvas-tab-title");

  if (!titleElement) return;

  closeCanvasTabContextMenu();

  const input = window.document.createElement("input");
  input.className = "canvas-tab-rename";
  input.value = displayCanvasDocumentTitle(canvasDocument);

  const main =
    tabElement.querySelector(".canvas-tab-main");

  tabElement.classList.add("renaming");
  main.replaceChildren(input);

  requestAnimationFrame(() => {
    input.focus();
    input.select();
  });

  let finished = false;

  const finish = save => {
    if (finished) return;
    finished = true;

    if (save) {
      const nextTitle = input.value.trim();

      if (nextTitle) {
        canvasDocument.title = nextTitle;
        canvasDocument.filename =
          normalizeProjectFilename(nextTitle);

        if (canvasDocument.id === activeCanvasDocumentId) {
          currentProjectName = canvasDocument.filename;
          saveActiveCanvasDocumentState();
        }
      }
    }

    renderCanvasTabs();

    if (save) {
      scheduleAutosave();
    }
  };

  input.addEventListener("pointerdown", event => {
    event.stopPropagation();
  });

  input.addEventListener("click", event => {
    event.stopPropagation();
  });

  input.addEventListener("dblclick", event => {
    event.stopPropagation();
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      finish(true);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      finish(false);
    }
  });

  input.addEventListener("blur", () => finish(true));
}

function closeCanvasTabContextMenu() {
  canvasTabContextMenu.hidden = true;
  canvasTabContextMenu.dataset.canvasDocumentId = "";
}

function placeCanvasTabContextMenu(clientX, clientY) {
  canvasTabContextMenu.style.left = `${clientX}px`;
  canvasTabContextMenu.style.top = `${clientY}px`;

  requestAnimationFrame(() => {
    const rect = canvasTabContextMenu.getBoundingClientRect();
    const pad = 8;

    const x =
      rect.right > window.innerWidth - pad
        ? Math.max(pad, window.innerWidth - rect.width - pad)
        : clientX;

    const y =
      rect.bottom > window.innerHeight - pad
        ? Math.max(pad, window.innerHeight - rect.height - pad)
        : clientY;

    canvasTabContextMenu.style.left = `${x}px`;
    canvasTabContextMenu.style.top = `${y}px`;
  });
}

function duplicateCanvasDocument(id) {
  if (id === activeCanvasDocumentId) {
    saveActiveCanvasDocumentState();
  }

  const source = canvasDocumentById(id);
  if (!source) return;

  const copyNumber =
    canvasDocuments.filter(document =>
      displayCanvasDocumentTitle(document).startsWith(
        `${displayCanvasDocumentTitle(source)} Copy`
      )
    ).length + 1;

  const title =
    copyNumber === 1
      ? `${displayCanvasDocumentTitle(source)} Copy`
      : `${displayCanvasDocumentTitle(source)} Copy ${copyNumber}`;

  const duplicate = {
    id: `canvas-document-${++canvasDocumentCounter}`,
    title,
    filename: normalizeProjectFilename(title),
    project: JSON.parse(JSON.stringify(source.project)),
    undoHistory: [...(source.undoHistory || [])],
    redoHistory: [...(source.redoHistory || [])],
    undoHistoryMeta: [...(source.undoHistoryMeta || [])],
    redoHistoryMeta: [...(source.redoHistoryMeta || [])],
    zoom: Number(source.zoom) || 1,
    panX: Number(source.panX) || 0,
    panY: Number(source.panY) || 0
  };

  const sourceIndex = canvasDocuments.findIndex(
    document => document.id === id
  );

  canvasDocuments.splice(
    sourceIndex + 1,
    0,
    duplicate
  );

  renderCanvasTabs();
  switchCanvasDocument(duplicate.id);
}

function reopenLastClosedCanvasDocument() {
  const entry = closedCanvasDocuments.pop();

  if (!entry) {
    return;
  }

  saveActiveCanvasDocumentState();

  const restored = {
    ...entry.document,
    id: `canvas-document-${++canvasDocumentCounter}`,
    project: JSON.parse(
      JSON.stringify(entry.document.project)
    ),
    undoHistory: [
      ...(entry.document.undoHistory || [])
    ],
    redoHistory: [
      ...(entry.document.redoHistory || [])
    ],
    undoHistoryMeta: [
      ...(entry.document.undoHistoryMeta || [])
    ],
    redoHistoryMeta: [
      ...(entry.document.redoHistoryMeta || [])
    ]
  };

  const insertIndex = Math.min(
    Math.max(entry.index, 0),
    canvasDocuments.length
  );

  canvasDocuments.splice(
    insertIndex,
    0,
    restored
  );

  renderCanvasTabs();
  switchCanvasDocument(restored.id);
}

function closeOtherCanvasDocuments(id) {
  if (id === activeCanvasDocumentId) {
    saveActiveCanvasDocumentState();
  }

  const target = canvasDocumentById(id);
  if (!target) return;

  canvasDocuments = [target];

  if (activeCanvasDocumentId !== id) {
    activeCanvasDocumentId = null;
    switchCanvasDocument(id);
  } else {
    renderCanvasTabs();
  }
}

function closeCanvasDocumentsToRight(id) {
  const index = canvasDocuments.findIndex(
    document => document.id === id
  );

  if (index < 0 || index >= canvasDocuments.length - 1) {
    return;
  }

  const removedIds = new Set(
    canvasDocuments
      .slice(index + 1)
      .map(document => document.id)
  );

  const activeRemoved =
    removedIds.has(activeCanvasDocumentId);

  if (activeCanvasDocumentId) {
    saveActiveCanvasDocumentState();
  }

  canvasDocuments =
    canvasDocuments.slice(0, index + 1);

  if (activeRemoved) {
    activeCanvasDocumentId = null;
    switchCanvasDocument(id);
  } else {
    renderCanvasTabs();
  }
}

function openCanvasTabContextMenu(
  event,
  canvasDocument,
  tabElement
) {
  event.preventDefault();
  event.stopPropagation();

  closeCanvasContextMenu();
  closeCanvasTabContextMenu();

  canvasTabContextMenu.dataset.canvasDocumentId =
    canvasDocument.id;

  canvasTabContextMenu.replaceChildren(
    contextMenuItem("Rename", "tab-rename"),
    contextMenuItem("Duplicate Tab", "tab-duplicate"),
    contextMenuSeparator(),
    contextMenuItem("Close", "tab-close"),
    contextMenuItem(
      "Close Other Tabs",
      "tab-close-others",
      {
        disabled: canvasDocuments.length <= 1
      }
    ),
    contextMenuItem(
      "Close Tabs to the Right",
      "tab-close-right",
      {
        disabled:
          canvasDocuments.findIndex(
            document => document.id === canvasDocument.id
          ) >= canvasDocuments.length - 1
      }
    ),
    contextMenuSeparator(),
    contextMenuItem(
      "Reopen Last Closed Tab",
      "tab-reopen-last",
      {
        disabled: !closedCanvasDocuments.length
      }
    )
  );

  /*
   * contextMenuItem predates tab menus and ignores disabled, so apply it here
   * explicitly for actions that are not currently available.
   */
  [...canvasTabContextMenu.querySelectorAll(".context-menu-item")]
    .forEach(button => {
      const action = button.dataset.contextAction;

      if (
        action === "tab-close-others" &&
        canvasDocuments.length <= 1
      ) {
        button.disabled = true;
      }

      if (
        action === "tab-close-right" &&
        canvasDocuments.findIndex(
          document => document.id === canvasDocument.id
        ) >= canvasDocuments.length - 1
      ) {
        button.disabled = true;
      }

      if (
        action === "tab-reopen-last" &&
        !closedCanvasDocuments.length
      ) {
        button.disabled = true;
      }
    });

  canvasTabContextMenu.hidden = false;
  placeCanvasTabContextMenu(
    event.clientX,
    event.clientY
  );
}

function runCanvasTabContextAction(action) {
  const id =
    canvasTabContextMenu.dataset.canvasDocumentId;

  const canvasDocument =
    canvasDocumentById(id);

  if (!canvasDocument) {
    closeCanvasTabContextMenu();
    return;
  }

  if (action === "tab-rename") {
    const tab =
      canvasTabs.querySelector(
        `[data-canvas-document-id="${id}"]`
      );

    if (tab) {
      beginCanvasTabRename(
        canvasDocument,
        tab
      );
      return;
    }
  }

  if (action === "tab-duplicate") {
    duplicateCanvasDocument(id);
  }

  if (action === "tab-close") {
    closeCanvasDocument(id);
  }

  if (action === "tab-close-others") {
    closeOtherCanvasDocuments(id);
  }

  if (action === "tab-close-right") {
    closeCanvasDocumentsToRight(id);
  }

  if (action === "tab-reopen-last") {
    reopenLastClosedCanvasDocument();
  }

  closeCanvasTabContextMenu();
}

canvasTabContextMenu.addEventListener(
  "pointerdown",
  event => {
    event.stopPropagation();
  }
);

canvasTabContextMenu.addEventListener(
  "click",
  event => {
    const button =
      event.target.closest("[data-context-action]");

    if (!button || button.disabled) return;

    event.preventDefault();
    event.stopPropagation();

    runCanvasTabContextAction(
      button.dataset.contextAction
    );
  }
);

function renderCanvasTabs() {
  canvasTabs.replaceChildren();

  canvasDocuments.forEach(document => {
    const tab = window.document.createElement("div");
    tab.className = "canvas-tab";
    tab.dataset.canvasDocumentId = document.id;
    tab.classList.toggle(
      "active",
      document.id === activeCanvasDocumentId
    );
    tab.setAttribute(
      "role",
      "tab"
    );
    tab.setAttribute(
      "aria-selected",
      document.id === activeCanvasDocumentId
        ? "true"
        : "false"
    );

    const main = window.document.createElement("button");
    main.type = "button";
    main.className = "canvas-tab-main";
    main.title = displayCanvasDocumentTitle(document);

    const title = window.document.createElement("span");
    title.className = "canvas-tab-title";
    title.textContent = displayCanvasDocumentTitle(document);
    main.appendChild(title);

    const close = window.document.createElement("button");
    close.type = "button";
    close.className = "canvas-tab-close";
    close.title = "Close canvas";
    close.setAttribute("aria-label", "Close canvas");
    close.textContent = "×";

    main.addEventListener("click", () => {
      switchCanvasDocument(document.id);
    });

    main.addEventListener("dblclick", event => {
      event.preventDefault();
      event.stopPropagation();
      beginCanvasTabRename(document, tab);
    });

    tab.addEventListener("contextmenu", event => {
      openCanvasTabContextMenu(
        event,
        document,
        tab
      );
    });

    close.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      closeCanvasDocument(document.id);
    });

    tab.append(main, close);
    canvasTabs.appendChild(tab);
  });

  requestAnimationFrame(() => {
    canvasTabs
      .querySelector(".canvas-tab.active")
      ?.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      });
  });
}

let newDocumentStartupMode = false;
let newDocumentSelectedTheme = "dark";

function clampNewDocumentDimension(value, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;

  return Math.max(
    16,
    Math.min(
      10000,
      Math.round(number)
    )
  );
}

function updateNewDocumentPresetFromSize() {
  const value =
    `${newDocumentWidth.value}x${newDocumentHeight.value}`;

  const match =
    [...newDocumentPreset.options]
      .find(option =>
        option.value === value
      );

  newDocumentPreset.value =
    match
      ? match.value
      : "custom";
}

function updateNewDocumentThemeCards(theme) {
  newDocumentSelectedTheme =
    normalizeApplicationTheme(theme);

  newDocumentThemeChoices
    .querySelectorAll(
      "[data-new-document-theme]"
    )
    .forEach(card => {
      const selected =
        card.dataset.newDocumentTheme ===
        newDocumentSelectedTheme;

      card.classList.toggle(
        "selected",
        selected
      );

      card.setAttribute(
        "aria-checked",
        selected
          ? "true"
          : "false"
      );
    });
}

function openNewDocumentModal({
  startup = false
} = {}) {
  if (!newDocumentModal) return;

  newDocumentStartupMode =
    Boolean(startup);

  newDocumentModal.dataset.startup =
    newDocumentStartupMode
      ? "true"
      : "false";

  const nextNumber =
    Math.max(
      1,
      canvasDocuments.length +
        (newDocumentStartupMode ? 0 : 1)
    );

  newDocumentName.value =
    newDocumentStartupMode
      ? "Untitled"
      : `Untitled ${nextNumber}`;

  newDocumentWidth.value =
    String(
      canvasWidth || 960
    );

  newDocumentHeight.value =
    String(
      canvasHeight || 640
    );

  newDocumentBackground.value =
    canvasBackgroundColor ||
    "#ffffff";

  newDocumentTransparent.checked =
    Boolean(
      canvasIsTransparent
    );

  newDocumentBackground.disabled =
    newDocumentTransparent.checked;

  updateNewDocumentPresetFromSize();

  updateNewDocumentThemeCards(
    applicationTheme
  );

  newDocumentModal.hidden =
    false;

  requestAnimationFrame(() => {
    newDocumentName.focus();
    newDocumentName.select();
  });
}

function closeNewDocumentModal({
  force = false
} = {}) {
  if (!newDocumentModal) return;

  if (
    newDocumentStartupMode &&
    !force
  ) {
    return;
  }

  newDocumentModal.hidden = true;
  newDocumentStartupMode = false;
}

function newDocumentProjectFromForm() {
  const width =
    clampNewDocumentDimension(
      newDocumentWidth.value,
      960
    );

  const height =
    clampNewDocumentDimension(
      newDocumentHeight.value,
      640
    );

  newDocumentWidth.value =
    String(width);

  newDocumentHeight.value =
    String(height);

  return {
    format: "vector-studio-project",
    version: 1,
    document: {
      width,
      height,
      backgroundColor:
        newDocumentBackground.value ||
        "#ffffff",
      transparent:
        Boolean(
          newDocumentTransparent.checked
        ),
      snapping:
        { ...snapSettings },
      guides: [],
      guidesVisible: true,
      guidesLocked: false,
      customGoogleFonts:
        customGoogleFontsForProject(),
      patternSwatches: [],
      perspective2: {
        horizonY: 220,
        leftVP: {
          x: -260,
          y: 220
        },
        rightVP: {
          x: 1220,
          y: 220
        },
        visible: false,
        activeSide: "right"
      }
    },
    objects: []
  };
}

function createDocumentFromNewDocumentModal() {
  const project =
    newDocumentProjectFromForm();

  const name =
    (
      newDocumentName.value ||
      "Untitled"
    ).trim() ||
    "Untitled";

  setApplicationTheme(
    newDocumentSelectedTheme
  );

  if (newDocumentStartupMode) {
    canvasDocuments = [];
    closedCanvasDocuments = [];
    activeCanvasDocumentId = null;
  } else {
    saveActiveCanvasDocumentState();
  }

  newDocumentModal.hidden = true;
  newDocumentStartupMode = false;

  createCanvasDocument({
    title: name,
    filename:
      normalizeProjectFilename(
        name
      ),
    project,
    activate: true
  });

  resetHistory();
  saveActiveCanvasDocumentState();
  renderCanvasTabs();

  toolStatus.textContent =
    `Created ${name} — ${project.document.width} × ${project.document.height} px`;
}

function newCanvasTab() {
  openNewDocumentModal();
}

newDocumentPreset.addEventListener(
  "change",
  () => {
    if (
      newDocumentPreset.value ===
      "custom"
    ) {
      return;
    }

    const [
      width,
      height
    ] =
      newDocumentPreset.value
        .split("x")
        .map(Number);

    newDocumentWidth.value =
      String(width);

    newDocumentHeight.value =
      String(height);
  }
);

[
  newDocumentWidth,
  newDocumentHeight
].forEach(input => {
  input.addEventListener(
    "input",
    updateNewDocumentPresetFromSize
  );
});

swapNewDocumentSize.addEventListener(
  "click",
  () => {
    const width =
      newDocumentWidth.value;

    newDocumentWidth.value =
      newDocumentHeight.value;

    newDocumentHeight.value =
      width;

    updateNewDocumentPresetFromSize();
  }
);

newDocumentTransparent.addEventListener(
  "change",
  () => {
    newDocumentBackground.disabled =
      newDocumentTransparent.checked;
  }
);

newDocumentThemeChoices.addEventListener(
  "click",
  event => {
    const card =
      event.target.closest(
        "[data-new-document-theme]"
      );

    if (!card) return;

    updateNewDocumentThemeCards(
      card.dataset.newDocumentTheme
    );
  }
);

newDocumentThemeChoices.addEventListener(
  "keydown",
  event => {
    const cards =
      [...newDocumentThemeChoices.querySelectorAll(
        "[data-new-document-theme]"
      )];

    const currentIndex =
      cards.findIndex(card =>
        card.getAttribute(
          "aria-checked"
        ) === "true"
      );

    if (
      ![
        "ArrowLeft",
        "ArrowRight"
      ].includes(event.key)
    ) {
      return;
    }

    event.preventDefault();

    const direction =
      event.key === "ArrowRight"
        ? 1
        : -1;

    const next =
      cards[
        (
          currentIndex +
          direction +
          cards.length
        ) %
        cards.length
      ];

    updateNewDocumentThemeCards(
      next.dataset.newDocumentTheme
    );

    next.focus();
  }
);

closeNewDocumentModalButton.addEventListener(
  "click",
  () => closeNewDocumentModal()
);

cancelNewDocumentButton.addEventListener(
  "click",
  () => closeNewDocumentModal()
);

createNewDocumentButton.addEventListener(
  "click",
  createDocumentFromNewDocumentModal
);

newDocumentModal.addEventListener(
  "pointerdown",
  event => {
    if (
      event.target ===
        newDocumentModal &&
      !newDocumentStartupMode
    ) {
      closeNewDocumentModal();
    }
  }
);

newDocumentModal.addEventListener(
  "keydown",
  event => {
    if (
      event.key === "Escape"
    ) {
      event.preventDefault();
      closeNewDocumentModal();
    }

    if (
      event.key === "Enter" &&
      event.target.tagName !== "BUTTON" &&
      event.target.tagName !== "SELECT"
    ) {
      event.preventDefault();
      createDocumentFromNewDocumentModal();
    }
  }
);


function initializeDefaultShapeAppearance() {
  fill.value = "none";
  stroke.value = DEFAULT_SHAPE_STROKE;
  strokeWidth.value = "1";

  const fillTrigger =
    document.querySelector(
      '[data-color-target="fill"]'
    );

  const strokeTrigger =
    document.querySelector(
      '[data-color-target="stroke"]'
    );

  if (fillTrigger) {
    const swatch =
      fillTrigger.querySelector(
        ".color-swatch"
      );

    const value =
      fillTrigger.querySelector(
        ".color-value"
      );

    if (swatch) {
      swatch.style.background =
        "transparent";
      swatch.classList.add(
        "transparent-swatch"
      );
    }

    if (value) {
      value.textContent = "None";
    }
  }

  if (strokeTrigger) {
    const swatch =
      strokeTrigger.querySelector(
        ".color-swatch"
      );

    const value =
      strokeTrigger.querySelector(
        ".color-value"
      );

    if (swatch) {
      swatch.classList.remove(
        "transparent-swatch"
      );
      swatch.style.background =
        DEFAULT_SHAPE_STROKE;
    }

    if (value) {
      value.textContent =
        DEFAULT_SHAPE_STROKE.toUpperCase();
    }
  }
}

function initializeCanvasTabs() {
  if (canvasDocuments.length) return;

  const initialProject = serializeProject();

  const document = {
    id: `canvas-document-${++canvasDocumentCounter}`,
    title: currentProjectName.replace(/\.vgs$/i, "") || "Untitled",
    filename: currentProjectName,
    project: JSON.parse(JSON.stringify(initialProject)),
    undoHistory: [...undoHistory],
    redoHistory: [...redoHistory],
    undoHistoryMeta: [...undoHistoryMeta],
    redoHistoryMeta: [...redoHistoryMeta],
    zoom,
    panX: zoomPanX,
    panY: zoomPanY
  };

  canvasDocuments.push(document);
  activeCanvasDocumentId = document.id;
  renderCanvasTabs();
}

newCanvasTabButton.addEventListener("click", newCanvasTab);

function serializeProject() {
  return {
    format: "vector-studio-project",
    version: 1,
    document: {
      width: canvasWidth,
      height: canvasHeight,
      backgroundColor: canvasBackgroundColor,
      transparent: canvasIsTransparent,
      snapping: { ...snapSettings },
      guides: documentGuides.map(guide => ({ ...guide })),
      guidesVisible,
      guidesLocked,
      customGoogleFonts:
        customGoogleFontsForProject(),
      geometryConstraints:
        documentGeometryConstraints.map(
          constraint =>
            JSON.parse(
              JSON.stringify(
                constraint
              )
            )
        )
    },
    objects: [...art.querySelectorAll(":scope > [data-object='true']")]
      .map(serializeElementForProject)
  };
}



function historyTimelineEntries() {
  const past = undoHistory.map((snapshot, index) => ({
    snapshot,
    meta: undoHistoryMeta[index] || null
  }));

  const futureSnapshots = [...redoHistory].reverse();
  const futureMeta = [...redoHistoryMeta].reverse();

  return [
    ...past,
    ...futureSnapshots.map((snapshot, index) => ({
      snapshot,
      meta: futureMeta[index] || null
    }))
  ];
}


function normalizeHistoryMeta(meta) {
  if (!meta) return null;
  if (typeof meta === "string") return { label: meta, detail: "" };
  return {
    label: String(meta.label || "Edit"),
    detail: String(meta.detail || "")
  };
}

function capitalizeHistoryLabel(value) {
  return String(value || "Object")
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function historyObjectLabel(element = selected) {
  if (!element) return "Object";
  if (isTextElement(element)) return "Text";
  if (isGroup(element)) return "Group";

  return capitalizeHistoryLabel(
    element.dataset.name ||
    element.dataset.shapeType ||
    element.dataset.originalShape ||
    element.dataset.shape ||
    element.tagName ||
    "Object"
  );
}

function historyTransformLabel(type, element = selected) {
  const object = historyObjectLabel(element);

  if (type === "move") {
    return { label: `${object} Translated`, detail: "Position changed" };
  }
  if (type === "rotate") {
    return { label: `${object} Rotated`, detail: "Rotation changed" };
  }
  if (type === "resize") {
    return { label: `${object} Resized`, detail: "Dimensions changed" };
  }
  if (type === "anchor") {
    return { label: `${object} Path Edited`, detail: "Anchor point moved" };
  }
  if (type === "control") {
    return { label: `${object} Path Edited`, detail: "Bézier handle adjusted" };
  }
  if (
    type === "corner-radius" ||
    type === "polygon-corner-radius" ||
    type === "path-corner-radius"
  ) {
    return { label: `${object} Corners Edited`, detail: "Corner radius changed" };
  }

  return { label: `${object} Edited`, detail: "Geometry changed" };
}

function parseHistorySnapshot(
  snapshot
) {
  try {
    return JSON.parse(snapshot);
  } catch {
    return null;
  }
}

function historyObjectName(
  object
) {
  if (!object) return "Object";

  return (
    object.dataset?.name ||
    object.dataset?.textValue ||
    (
      object.tag
        ? capitalize(
            String(object.tag)
          )
        : "Object"
    )
  );
}

function describeHistoryTransition(
  previousSnapshot,
  nextSnapshot
) {
  const previous =
    parseHistorySnapshot(
      previousSnapshot
    );

  const next =
    parseHistorySnapshot(
      nextSnapshot
    );

  if (!previous || !next) {
    return {
      label: "Edit",
      detail: "Document state",
    };
  }

  const previousObjects =
    previous.objects || [];
  const nextObjects =
    next.objects || [];

  if (
    nextObjects.length >
    previousObjects.length
  ) {
    const added =
      nextObjects[
        nextObjects.length - 1
      ];

    return {
      label:
        `Create ${historyObjectName(added)}`,
      detail:
        `${nextObjects.length} object${nextObjects.length === 1 ? "" : "s"}`,
    };
  }

  if (
    nextObjects.length <
    previousObjects.length
  ) {
    return {
      label: "Delete",
      detail:
        `${nextObjects.length} object${nextObjects.length === 1 ? "" : "s"} remaining`,
    };
  }

  const prevDoc =
    previous.document || {};
  const nextDoc =
    next.document || {};

  if (
    prevDoc.width !== nextDoc.width ||
    prevDoc.height !== nextDoc.height
  ) {
    return {
      label: "Resize Artboard",
      detail:
        `${nextDoc.width} × ${nextDoc.height}`,
    };
  }

  if (
    prevDoc.backgroundColor !==
      nextDoc.backgroundColor ||
    prevDoc.transparent !==
      nextDoc.transparent
  ) {
    return {
      label: "Canvas Appearance",
      detail:
        nextDoc.transparent
          ? "Transparent background"
          : String(
              nextDoc.backgroundColor ||
              "Background"
            ),
    };
  }

  if (
    JSON.stringify(
      previousObjects
    ) !==
    JSON.stringify(
      nextObjects
    )
  ) {
    let changedIndex = -1;

    for (
      let index = 0;
      index <
      Math.min(
        previousObjects.length,
        nextObjects.length
      );
      index += 1
    ) {
      if (
        JSON.stringify(
          previousObjects[index]
        ) !==
        JSON.stringify(
          nextObjects[index]
        )
      ) {
        changedIndex = index;
        break;
      }
    }

    const changed =
      changedIndex >= 0
        ? nextObjects[changedIndex]
        : null;

    return {
      label: changed
        ? `Edit ${historyObjectName(changed)}`
        : "Edit Artwork",
      detail:
        "Transform, appearance, geometry, or order",
    };
  }

  return {
    label: "Document Change",
    detail: "Editor state",
  };
}

function renderHistoryPanel() {
  if (
    !historyView ||
    !historyView.classList.contains("active")
  ) {
    return;
  }

  const entries =
    historyTimelineEntries();

  const snapshots =
    entries.map(entry => entry.snapshot);

  const currentIndex =
    undoHistory.length - 1;

  historySteps.replaceChildren();

  snapshots.forEach(
    (snapshot, index) => {
      const explicitMeta =
        normalizeHistoryMeta(entries[index]?.meta);

      const description =
        explicitMeta ||
        (
          index === 0
            ? {
                label: "Initial State",
                detail: "Document opened",
              }
            : describeHistoryTransition(
                snapshots[index - 1],
                snapshot
              )
        );

      const button =
        document.createElement(
          "button"
        );

      button.type = "button";
      button.className =
        "history-step";

      if (index === currentIndex) {
        button.classList.add(
          "current"
        );
      } else if (
        index > currentIndex
      ) {
        button.classList.add(
          "future"
        );
      }

      button.dataset.historyIndex =
        String(index);

      button.setAttribute(
        "role",
        "option"
      );

      button.setAttribute(
        "aria-selected",
        index === currentIndex
          ? "true"
          : "false"
      );

      const indexLabel =
        String(index).padStart(
          2,
          "0"
        );

      button.innerHTML = `
        <span class="history-step-index">${indexLabel}</span>
        <span class="history-step-copy">
          <span class="history-step-label"></span>
          <span class="history-step-detail"></span>
        </span>
        <span class="history-step-state"></span>
      `;

      button.querySelector(
        ".history-step-label"
      ).textContent =
        description.label;

      button.querySelector(
        ".history-step-detail"
      ).textContent =
        description.detail;

      button.querySelector(
        ".history-step-state"
      ).textContent =
        index === currentIndex
          ? "Current"
          : index > currentIndex
            ? "Redo"
            : "";

      historySteps.appendChild(
        button
      );
    }
  );

  historyUndoButton.disabled =
    undoHistory.length <= 1;

  historyRedoButton.disabled =
    redoHistory.length === 0;

  historyPositionLabel.textContent =
    `${currentIndex + 1} / ${snapshots.length}`;

  requestAnimationFrame(() => {
    historySteps
      .querySelector(
        ".history-step.current"
      )
      ?.scrollIntoView({
        block: "nearest",
      });
  });
}

function showHistoryPanel() {
  showRightPanel("history");
  renderHistoryPanel();
}

function jumpToHistoryStep(
  index
) {
  const entries =
    historyTimelineEntries();

  const snapshots =
    entries.map(entry => entry.snapshot);

  const metas =
    entries.map(entry => normalizeHistoryMeta(entry.meta));

  const targetIndex =
    Math.max(
      0,
      Math.min(
        snapshots.length - 1,
        Number(index)
      )
    );

  if (
    !Number.isFinite(
      targetIndex
    )
  ) {
    return;
  }

  const targetSnapshot =
    snapshots[targetIndex];

  undoHistory =
    snapshots.slice(
      0,
      targetIndex + 1
    );

  undoHistoryMeta =
    metas.slice(
      0,
      targetIndex + 1
    );

  redoHistory =
    snapshots
      .slice(targetIndex + 1)
      .reverse();

  redoHistoryMeta =
    metas
      .slice(targetIndex + 1)
      .reverse();

  restoreHistorySnapshot(
    targetSnapshot
  );

  toolStatus.textContent =
    `History step ${targetIndex + 1}`;

  renderHistoryPanel();
}

function projectSnapshotString() {
  return JSON.stringify(serializeProject());
}

function updateHistoryControls() {
  if (!switchingCanvasDocument) {
    const document = activeCanvasDocument();

    if (document) {
      document.undoHistory = [...undoHistory];
      document.redoHistory = [...redoHistory];
      document.undoHistoryMeta = [...undoHistoryMeta];
      document.redoHistoryMeta = [...redoHistoryMeta];
      document.project = serializeProject();
      document.filename = currentProjectName;
    }
  }

  document.querySelectorAll('[data-command="undo"]').forEach(button => {
    button.disabled = undoHistory.length <= 1;
  });

  document.querySelectorAll('[data-command="redo"]').forEach(button => {
    button.disabled = redoHistory.length === 0;
  });

  renderHistoryPanel();
}

function resetHistory() {
  undoHistory = [projectSnapshotString()];
  redoHistory = [];
  undoHistoryMeta = [{ label: "Initial State", detail: "Document opened" }];
  redoHistoryMeta = [];
  updateHistoryControls();
}

function recordHistory(meta = null) {
  if (historyRestoring) return;

  const snapshot = projectSnapshotString();
  const current = undoHistory[undoHistory.length - 1];

  if (snapshot === current) {
    updateHistoryControls();
    return;
  }

  undoHistory.push(snapshot);
  undoHistoryMeta.push(normalizeHistoryMeta(meta));

  if (undoHistory.length > HISTORY_LIMIT + 1) {
    undoHistory.shift();
    undoHistoryMeta.shift();
  }

  redoHistory = [];
  redoHistoryMeta = [];
  updateHistoryControls();
  scheduleAutosave();
}

function restoreHistorySnapshot(snapshot) {
  historyRestoring = true;

  try {
    const project = JSON.parse(snapshot);
    loadProjectData(project);
  } finally {
    historyRestoring = false;
  }

  updateHistoryControls();
}

function undo() {
  if (undoHistory.length <= 1) return;

  const current = undoHistory.pop();
  const meta = undoHistoryMeta.pop() || null;

  redoHistory.push(current);
  redoHistoryMeta.push(meta);

  if (redoHistory.length > HISTORY_LIMIT) {
    redoHistory.shift();
    redoHistoryMeta.shift();
  }

  restoreHistorySnapshot(undoHistory[undoHistory.length - 1]);
  toolStatus.textContent = "Undo";
  scheduleAutosave();
}

function redo() {
  if (!redoHistory.length) return;

  const snapshot = redoHistory.pop();
  const meta = redoHistoryMeta.pop() || null;

  undoHistory.push(snapshot);
  undoHistoryMeta.push(meta);

  if (undoHistory.length > HISTORY_LIMIT + 1) {
    undoHistory.shift();
    undoHistoryMeta.shift();
  }

  restoreHistorySnapshot(snapshot);
  toolStatus.textContent = "Redo";
  scheduleAutosave();
}

function downloadTextFile(filename, text, mime = "application/json") {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  setTimeout(() => URL.revokeObjectURL(url), 0);
}

function normalizeProjectFilename(name) {
  let filename = (name || "").trim();

  if (!filename) {
    filename = "untitled.vgs";
  }

  filename = filename.replace(/[\\/:*?"<>|]+/g, "-");

  if (!filename.toLowerCase().endsWith(".vgs")) {
    filename += ".vgs";
  }

  return filename;
}

function openSaveProjectFallback(json) {
  saveProjectFilename.value = normalizeProjectFilename(currentProjectName);
  selectionQuickMenu.hidden = true;
  closeCanvasContextMenu();
  saveProjectModal.hidden = false;

  requestAnimationFrame(() => {
    saveProjectFilename.focus();
    const dot = saveProjectFilename.value.toLowerCase().lastIndexOf(".vgs");
    saveProjectFilename.setSelectionRange(0, dot > 0 ? dot : saveProjectFilename.value.length);
  });

  saveProjectModal._pendingJson = json;
}

function closeSaveProjectFallback() {
  saveProjectModal.hidden = true;
  saveProjectModal._pendingJson = null;
  renderSelectionQuickMenu();
}

function confirmFallbackSave() {
  const json = saveProjectModal._pendingJson;
  if (!json) return;

  currentProjectName = normalizeProjectFilename(saveProjectFilename.value);

  downloadTextFile(
    currentProjectName,
    json,
    "application/json"
  );

  const activeDocument = activeCanvasDocument();

  if (activeDocument) {
    activeDocument.filename = currentProjectName;
    activeDocument.title =
      currentProjectName.replace(/\.vgs$/i, "");
    saveActiveCanvasDocumentState();
    renderCanvasTabs();
  }

  toolStatus.textContent = `Saved ${currentProjectName}`;
  closeSaveProjectFallback();
}


historySteps.addEventListener(
  "click",
  event => {
    const step =
      event.target.closest(
        "[data-history-index]"
      );

    if (!step) return;

    jumpToHistoryStep(
      step.dataset.historyIndex
    );
  }
);

historyUndoButton.addEventListener(
  "click",
  () => {
    undo();
    renderHistoryPanel();
  }
);

historyRedoButton.addEventListener(
  "click",
  () => {
    redo();
    renderHistoryPanel();
  }
);

confirmSaveProject.addEventListener("click", confirmFallbackSave);
cancelSaveProject.addEventListener("click", closeSaveProjectFallback);
closeSaveProjectModal.addEventListener("click", closeSaveProjectFallback);

saveProjectModal.addEventListener("pointerdown", event => {
  if (event.target === saveProjectModal) {
    closeSaveProjectFallback();
  }
});

saveProjectFilename.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    confirmFallbackSave();
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeSaveProjectFallback();
  }
});

async function saveProject() {
  if (activePath) finishPath();

  const project = serializeProject();
  const json = JSON.stringify(project, null, 2);

  currentProjectName = normalizeProjectFilename(currentProjectName);

  /*
   * Use the real OS Save As picker where available.
   */
  if ("showSaveFilePicker" in window) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: currentProjectName,
        types: [
          {
            description: "Vector Studio Project",
            accept: {
              "application/json": [".vgs"]
            }
          }
        ],
        excludeAcceptAllOption: false
      });

      const writable = await handle.createWritable();
      await writable.write(json);
      await writable.close();

      currentProjectName = handle.name || currentProjectName;

      const activeDocument = activeCanvasDocument();

      if (activeDocument) {
        activeDocument.filename = currentProjectName;
        activeDocument.title =
          currentProjectName.replace(/\.vgs$/i, "");
        saveActiveCanvasDocumentState();
        renderCanvasTabs();
      }

      toolStatus.textContent = `Saved ${currentProjectName}`;
      return;
    } catch (error) {
      if (error && error.name === "AbortError") {
        toolStatus.textContent = "Save cancelled";
        return;
      }

      console.warn(
        "Native Save As failed; opening in-app filename dialog.",
        error
      );
    }
  }

  /*
   * Browsers without File System Access cannot expose a folder picker.
   * Give the user an in-app filename dialog instead of immediately downloading.
   */
  openSaveProjectFallback(json);
}

function createElementFromProject(data, isTopLevel = true) {
  const element = document.createElementNS(SVG_NS, data.tag);

  Object.entries(data.attributes || {}).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });

  Object.entries(data.dataset || {}).forEach(([name, value]) => {
    element.dataset[name] = value;
  });

  if (isTopLevel) {
    element.dataset.object = "true";
    delete element.dataset.groupChild;
  } else {
    element.removeAttribute("data-object");
    element.dataset.groupChild = "true";
  }

  if (Array.isArray(data.children) && data.dataset?.group === "true") {
    data.children.forEach(childData => {
      element.appendChild(
        createElementFromProject(childData, false)
      );
    });
  } else if (
    data.innerHTML &&
    (
      data.dataset?.compoundShape === "true" ||
      data.tag === "text"
    )
  ) {
    element.innerHTML = data.innerHTML;
  }

  if (data.tag === "text") {
    renderTextElement(element);
  }

  if (Array.isArray(data.anchors)) {
    element._anchors = data.anchors.map(anchor => ({ ...anchor }));
    element.dataset.editorPath = "true";
    updatePathD(element);
  }

  return element;
}

function loadProjectData(project) {
  if (
    !project ||
    project.format !== "vector-studio-project" ||
    !project.document ||
    !Array.isArray(project.objects)
  ) {
    throw new Error("This is not a valid Vector Studio project file.");
  }

  cancelPath();
  pendingShape = null;
  startPoint = null;
  shapeBuilderDrawing = false;
  shapeBuilderPoints = [];
  shapeBuilderHits = [];
  resetShapeBuilderRegions();

  art.innerHTML = "";
  paintDefs.innerHTML = "";
  deselect();

  resizeCanvas(
    Number(project.document.width) || 960,
    Number(project.document.height) || 640
  );

  canvasBackgroundColor =
    project.document.backgroundColor || "#ffffff";

  canvasIsTransparent =
    Boolean(project.document.transparent);

  canvasBackground.value = canvasBackgroundColor;
  canvasTransparent.checked = canvasIsTransparent;
  updateCanvasBackground();

  if (project.document.snapping) {
    Object.assign(snapSettings, project.document.snapping);
  }
  updateSnapMenuChecks();

  documentGuides =
    normalizeGuideData(
      project.document.guides
    );

  guidesVisible =
    project.document.guidesVisible !== false;

  guidesLocked =
    Boolean(
      project.document.guidesLocked
    );

  renderGuides();

  documentGeometryConstraints =
    normalizeDocumentGeometryConstraints(
      project.document.geometryConstraints ||
      []
    );

  crossConstraintEndpointA =
    null;

  crossConstraintEndpointB =
    null;

  restoreCustomGoogleFonts(
    project.document.customGoogleFonts
  );

  patternSwatches =
    Array.isArray(
      project.document.patternSwatches
    )
      ? project.document.patternSwatches.map(
          swatch => ({
            ...swatch
          })
        )
      : [];

  renderPatternSwatches();

  artBrushPresets =
    Array.isArray(
      project.document.artBrushPresets
    )
      ? project.document.artBrushPresets.map(
          preset => ({
            ...preset
          })
        )
      : [];

  artBrushPresetCounter =
    artBrushPresets.length;

  renderArtBrushPresetOptions();

  perspective2State =
    normalizePerspective2State(
      project.document.perspective2 ||
      {
        horizonY:
          canvasHeight * 0.34,
        leftVP: {
          x:
            -canvasWidth * 0.28
        },
        rightVP: {
          x:
            canvasWidth * 1.28
        },
        visible: false,
        activeSide: "right"
      }
    );

  drawPerspective2Grid();

  let highestCounter = 0;

  project.objects.forEach(data => {
    const element = createElementFromProject(data);
    art.appendChild(element);

    if (element.dataset.rotation === undefined) {
      element.dataset.rotation = 0;
    }
    if (
      isArtBrushObject(
        element
      )
    ) {
      renderArtBrushObject(
        element
      );
    }

    applyObjectTransform(element);
    applyLayerState(element);

    const name = element.dataset.name || "";
    const match = name.match(/(\d+)$/);

    if (match) {
      highestCounter = Math.max(highestCounter, Number(match[1]));
    }
  });

  objectCounter = Math.max(
    highestCounter,
    project.objects.length
  );

  art
    .querySelectorAll(
      ":scope > path"
    )
    .forEach(
      path => {
        if (
          path.dataset.constraintPathId
        ) {
          ensurePathConstraintId(
            path
          );
        }
      }
    );

  pruneDocumentGeometryConstraints();

  restoreGradientDefinitions();
  refreshAllStrokeProfiles();
  refreshPerspective2LinkedShapes();
  setTool("select");
  renderLayers();
  drawSelection();
}

function openProjectPicker() {
  projectFileInput.value = "";
  projectFileInput.click();
}

projectFileInput.addEventListener("change", async () => {
  const file = projectFileInput.files?.[0];
  if (!file) return;

  try {
    const text = await file.text();
    const project = JSON.parse(text);

    createCanvasDocument({
      project,
      title: file.name.replace(/\.(vgs|json)$/i, ""),
      filename: file.name.replace(/\.json$/i, ".vgs"),
      activate: true
    });

    resetHistory();
    saveActiveCanvasDocumentState();
    renderCanvasTabs();
    toolStatus.textContent = `Opened ${file.name}`;
  } catch (error) {
    console.error(error);
    alert(error.message || "Could not open this project file.");
  }
});

/* ---------------- EXPORT ---------------- */

const exportModal = document.querySelector("#exportModal");
const exportFilename = document.querySelector("#exportFilename");
const exportFormat = document.querySelector("#exportFormat");
const exportScope = document.querySelector("#exportScope");
const exportIncludeBackground = document.querySelector("#exportIncludeBackground");
const exportMessage = document.querySelector("#exportMessage");
const aiExportCaveat = document.querySelector("#aiExportCaveat");
const svgPreviewWrap = document.querySelector("#svgPreviewWrap");
const svgOutput = document.querySelector("#svgOutput");
const downloadExportBtn = document.querySelector("#downloadExportBtn");
const repeatActionMenuItem = document.querySelector("#repeatActionMenuItem");
const repeatActionCopy = document.querySelector("#repeatActionCopy");
const repeatActionCopyRow = document.querySelector("#repeatActionCopyRow");
const pngExportOptions = document.querySelector("#pngExportOptions");
const pngResolutionPreset = document.querySelector("#pngResolutionPreset");
const pngCustomSizesWrap = document.querySelector("#pngCustomSizesWrap");
const pngCustomSizes = document.querySelector("#pngCustomSizes");
const pngResolutionSummary = document.querySelector("#pngResolutionSummary");

function baseExportName() {
  return (currentProjectName || "vector-artwork")
    .replace(/\.(vgs|json|svg|png|ai|pdf)$/i, "") || "vector-artwork";
}

function normalizeDownloadFilename(name, extension) {
  let filename = (name || "").trim() || "vector-artwork";
  filename = filename.replace(/[\\/:*?"<>|]+/g, "-");
  filename = filename.replace(/\.(svg|png|ai|pdf|vgs|json)$/i, "");
  return `${filename}.${extension}`;
}

function getExportTargets(scope) {
  if (scope === "selection") {
    return selectedItems.filter(
      item => item && item.isConnected && !isLayerHidden(item)
    );
  }

  return [...art.querySelectorAll(":scope > [data-object='true']")]
    .filter(element => !isLayerHidden(element));
}

function getSelectionExportBounds(targets) {
  const bounds = targets.map(elementCanvasBounds);
  return {
    left: Math.min(...bounds.map(b => b.left)),
    top: Math.min(...bounds.map(b => b.top)),
    right: Math.max(...bounds.map(b => b.right)),
    bottom: Math.max(...bounds.map(b => b.bottom))
  };
}

function buildExportSvg(scope = exportScope.value, includeBackground = exportIncludeBackground.checked) {
  if (activePath) finishPath();

  const targets = getExportTargets(scope);

  if (!targets.length) {
    throw new Error(
      scope === "selection"
        ? "No shapes are selected."
        : "There is nothing on the canvas to export."
    );
  }

  const exportSvg = document.createElementNS(SVG_NS, "svg");
  exportSvg.setAttribute("xmlns", SVG_NS);

  let width;
  let height;
  let viewBox;
  let backgroundRect = null;

  if (scope === "selection") {
    const bounds = getSelectionExportBounds(targets);
    width = Math.max(1, Math.ceil(bounds.right - bounds.left));
    height = Math.max(1, Math.ceil(bounds.bottom - bounds.top));
    viewBox = `${bounds.left} ${bounds.top} ${width} ${height}`;

    if (includeBackground && !canvasIsTransparent) {
      backgroundRect = document.createElementNS(SVG_NS, "rect");
      backgroundRect.setAttribute("x", bounds.left);
      backgroundRect.setAttribute("y", bounds.top);
      backgroundRect.setAttribute("width", width);
      backgroundRect.setAttribute("height", height);
      backgroundRect.setAttribute("fill", canvasBackgroundColor);
      exportSvg.appendChild(backgroundRect);
    }
  } else {
    width = canvasWidth;
    height = canvasHeight;
    viewBox = `0 0 ${canvasWidth} ${canvasHeight}`;

    if (includeBackground && !canvasIsTransparent) {
      backgroundRect = document.createElementNS(SVG_NS, "rect");
      backgroundRect.setAttribute("x", 0);
      backgroundRect.setAttribute("y", 0);
      backgroundRect.setAttribute("width", canvasWidth);
      backgroundRect.setAttribute("height", canvasHeight);
      backgroundRect.setAttribute("fill", canvasBackgroundColor);
      exportSvg.appendChild(backgroundRect);
    }
  }

  exportSvg.setAttribute("width", width);
  exportSvg.setAttribute("height", height);
  exportSvg.setAttribute("viewBox", viewBox);

  targets.forEach(target => {
    const clone = target.cloneNode(true);
    clone.style.strokeOpacity = "";
    exportSvg.appendChild(clone);

    const profile =
      normalizeStrokeProfile(
        target.dataset.strokeProfile
      );

    if (
      profile !== "uniform" &&
      strokeProfileEligible(target)
    ) {
      const profileClone =
        createStrokeProfileOverlay(
          target
        );

      if (profileClone) {
        profileClone.removeAttribute(
          "data-stroke-profile-overlay"
        );
        profileClone.removeAttribute(
          "data-stroke-profile-owner"
        );

        clone.style.strokeOpacity =
          "0";

        exportSvg.appendChild(
          profileClone
        );
      }
    }
  });

  const source = new XMLSerializer().serializeToString(exportSvg);

  return { source, width, height };
}


const PNG_RESOLUTION_PRESETS = {
  single: {
    mode: "scale",
    values: [1]
  },
  retina: {
    mode: "scale",
    values: [1, 2, 3]
  },
  hires: {
    mode: "scale",
    values: [1, 2, 4]
  },
  icons: {
    mode: "maxDimension",
    values: [
      16,
      32,
      64,
      128,
      256,
      512
    ]
  },
  presentation: {
    mode: "maxDimension",
    values: [
      800,
      1200,
      1600,
      2400
    ]
  }
};

function parsePngCustomSizes() {
  return String(
    pngCustomSizes?.value ||
    ""
  )
    .split(/[,\s]+/)
    .map(Number)
    .filter(
      value =>
        Number.isFinite(value) &&
        value >= 1
    )
    .map(
      value =>
        Math.max(
          1,
          Math.min(
            16384,
            Math.round(value)
          )
        )
    )
    .filter(
      (value, index, values) =>
        values.indexOf(value) ===
        index
    )
    .sort(
      (a, b) =>
        a - b
    );
}

function pngResolutionDefinition() {
  const preset =
    pngResolutionPreset?.value ||
    "single";

  if (preset === "custom") {
    return {
      mode:
        "maxDimension",
      values:
        parsePngCustomSizes()
    };
  }

  return (
    PNG_RESOLUTION_PRESETS[
      preset
    ] ||
    PNG_RESOLUTION_PRESETS
      .single
  );
}

function pngOutputDimensions(
  sourceWidth,
  sourceHeight,
  definition
) {
  const width =
    Math.max(
      1,
      Number(sourceWidth) || 1
    );

  const height =
    Math.max(
      1,
      Number(sourceHeight) || 1
    );

  const maxDimension =
    Math.max(
      width,
      height
    );

  return definition.values.map(
    value => {
      let scale = 1;
      let label = "";

      if (
        definition.mode ===
        "scale"
      ) {
        scale =
          Math.max(
            0.01,
            Number(value) || 1
          );

        label =
          `${value}x`;
      } else {
        scale =
          Math.max(
            0.01,
            Number(value) /
              maxDimension
          );

        label =
          `${Math.round(
            value
          )}px`;
      }

      return {
        width:
          Math.max(
            1,
            Math.round(
              width * scale
            )
          ),
        height:
          Math.max(
            1,
            Math.round(
              height * scale
            )
          ),
        scale,
        label
      };
    }
  )
  .filter(
    (
      item,
      index,
      values
    ) =>
      values.findIndex(
        candidate =>
          candidate.width ===
            item.width &&
          candidate.height ===
            item.height
      ) === index
  );
}

function pngResolutionItems(
  width,
  height
) {
  const definition =
    pngResolutionDefinition();

  if (
    !definition.values.length
  ) {
    return [];
  }

  return pngOutputDimensions(
    width,
    height,
    definition
  );
}

function pngFilenameBase(
  filename
) {
  return normalizeDownloadFilename(
    filename,
    "png"
  ).replace(
    /\.png$/i,
    ""
  );
}

function pngResolutionFilename(
  base,
  item
) {
  return (
    `${base}-${item.width}x${item.height}.png`
  );
}

function updatePngExportOptions(
  width = null,
  height = null
) {
  const isPng =
    exportFormat.value ===
    "png";

  pngExportOptions.hidden =
    !isPng;

  if (!isPng) {
    return;
  }

  const isCustom =
    pngResolutionPreset.value ===
    "custom";

  pngCustomSizesWrap.hidden =
    !isCustom;

  if (
    !Number.isFinite(width) ||
    !Number.isFinite(height)
  ) {
    pngResolutionSummary.textContent =
      "";
    return;
  }

  const items =
    pngResolutionItems(
      width,
      height
    );

  if (!items.length) {
    pngResolutionSummary.textContent =
      "Enter at least one valid size between 1 and 16384 px.";

    return;
  }

  const dimensions =
    items
      .map(
        item =>
          `${item.width}×${item.height}`
      )
      .join(", ");

  pngResolutionSummary.textContent =
    items.length === 1
      ? `1 PNG • ${dimensions} px`
      : `${items.length} PNGs in one ZIP • ${dimensions} px`;
}

function renderPngBlob(
  source,
  width,
  height
) {
  return new Promise(
    (resolve, reject) => {
      const svgBlob =
        new Blob(
          [source],
          {
            type:
              "image/svg+xml;charset=utf-8"
          }
        );

      const url =
        URL.createObjectURL(
          svgBlob
        );

      const img =
        new Image();

      img.onload =
        () => {
          const canvasEl =
            document.createElement(
              "canvas"
            );

          canvasEl.width =
            Math.max(
              1,
              Math.round(width)
            );

          canvasEl.height =
            Math.max(
              1,
              Math.round(height)
            );

          const ctx =
            canvasEl.getContext(
              "2d"
            );

          ctx.clearRect(
            0,
            0,
            canvasEl.width,
            canvasEl.height
          );

          ctx.drawImage(
            img,
            0,
            0,
            canvasEl.width,
            canvasEl.height
          );

          canvasEl.toBlob(
            blob => {
              URL.revokeObjectURL(
                url
              );

              if (!blob) {
                reject(
                  new Error(
                    "Could not create PNG export."
                  )
                );

                return;
              }

              resolve(blob);
            },
            "image/png"
          );
        };

      img.onerror =
        () => {
          URL.revokeObjectURL(
            url
          );

          reject(
            new Error(
              "Could not render PNG export."
            )
          );
        };

      img.src = url;
    }
  );
}

function downloadBlobFile(
  filename,
  blob
) {
  const url =
    URL.createObjectURL(
      blob
    );

  const link =
    document.createElement(
      "a"
    );

  link.href = url;
  link.download = filename;

  document.body.appendChild(
    link
  );

  link.click();
  link.remove();

  setTimeout(
    () =>
      URL.revokeObjectURL(
        url
      ),
    0
  );
}

async function downloadPngResolutionSet(
  filename,
  source,
  width,
  height
) {
  const items =
    pngResolutionItems(
      width,
      height
    );

  if (!items.length) {
    throw new Error(
      "Enter at least one valid PNG resolution."
    );
  }

  const base =
    pngFilenameBase(
      filename
    );

  if (
    items.length === 1
  ) {
    const item =
      items[0];

    const blob =
      await renderPngBlob(
        source,
        item.width,
        item.height
      );

    const outputName =
      pngResolutionPreset.value ===
        "single"
        ? `${base}.png`
        : pngResolutionFilename(
            base,
            item
          );

    downloadBlobFile(
      outputName,
      blob
    );

    return {
      count: 1,
      filename:
        outputName
    };
  }

  const JSZip =
    window.JSZip;

  if (
    typeof JSZip !==
    "function"
  ) {
    throw new Error(
      "PNG resolution-set ZIP library could not be loaded."
    );
  }

  const zip =
    new JSZip();

  const folder =
    zip.folder(
      `${base}-png`
    );

  for (
    const item of items
  ) {
    const blob =
      await renderPngBlob(
        source,
        item.width,
        item.height
      );

    folder.file(
      pngResolutionFilename(
        base,
        item
      ),
      blob
    );
  }

  const zipBlob =
    await zip.generateAsync({
      type:
        "blob",
      compression:
        "DEFLATE",
      compressionOptions: {
        level: 6
      }
    });

  const zipFilename =
    `${base}-png-resolutions.zip`;

  downloadBlobFile(
    zipFilename,
    zipBlob
  );

  return {
    count:
      items.length,
    filename:
      zipFilename
  };
}

function updateExportPreview() {
  const format = exportFormat.value;
  const scope = exportScope.value;

  svgPreviewWrap.style.display = format === "svg" ? "block" : "none";
  pngExportOptions.hidden =
    format !== "png";
  pngCustomSizesWrap.hidden =
    format !== "png" ||
    pngResolutionPreset.value !==
      "custom";

  if (canvasIsTransparent) {
    exportIncludeBackground.checked = false;
    exportIncludeBackground.disabled = true;
  } else {
    exportIncludeBackground.disabled = false;
  }

  if (scope === "selection" && !selectedItems.length) {
    exportMessage.textContent = "Select one or more shapes to export the selection.";
    downloadExportBtn.disabled = true;
    if (format === "svg") {
      svgOutput.value = "";
    }
    return;
  }

  downloadExportBtn.disabled = false;

  try {
    const { source, width, height } = buildExportSvg(scope, exportIncludeBackground.checked);

    const backgroundNote = canvasIsTransparent || !exportIncludeBackground.checked
      ? "transparent background"
      : "background included";

    aiExportCaveat.hidden = format !== "ai";

    updatePngExportOptions(
      width,
      height
    );

    const formatLabel =
      format === "ai"
        ? "AI (PDF-compatible vector)"
        : format.toUpperCase();

    const compatibilityNote =
      format === "ai"
        ? " • opens in Adobe Illustrator; Illustrator-native live metadata is not included"
        : "";

    const pngItems =
      format === "png"
        ? pngResolutionItems(
            width,
            height
          )
        : [];

    const pngNote =
      format === "png" &&
      pngItems.length > 1
        ? ` • ${pngItems.length} PNG resolutions`
        : "";

    exportMessage.textContent =
      `${formatLabel} export • ${scope === "canvas" ? "whole canvas" : "selection"} • source ${Math.round(width)} × ${Math.round(height)} px • ${backgroundNote}${pngNote}${compatibilityNote}`;

    if (format === "svg") {
      svgOutput.value = source;
    }
  } catch (error) {
    exportMessage.textContent = error.message || "Export is not available.";
    downloadExportBtn.disabled = true;
    if (format === "svg") {
      svgOutput.value = "";
    }
  }
}

function openExportModal() {
  selectionQuickMenu.hidden = true;
  closeCanvasContextMenu();

  exportFilename.value = baseExportName();
  exportIncludeBackground.checked = !canvasIsTransparent;
  exportIncludeBackground.disabled = canvasIsTransparent;
  exportScope.value = selectedItems.length ? "selection" : "canvas";
  exportFormat.value = "svg";
  updateExportPreview();
  exportModal.classList.remove("hidden");
}

function closeExportModal() {
  exportModal.classList.add("hidden");
  renderSelectionQuickMenu();
}

function downloadSvgFile(filename, source) {
  downloadTextFile(filename, source, "image/svg+xml");
}

function downloadPngFile(filename, source, width, height) {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const canvasEl = document.createElement("canvas");
      canvasEl.width = Math.max(1, Math.round(width));
      canvasEl.height = Math.max(1, Math.round(height));

      const ctx = canvasEl.getContext("2d");
      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
      ctx.drawImage(img, 0, 0, canvasEl.width, canvasEl.height);

      canvasEl.toBlob(blob => {
        URL.revokeObjectURL(url);

        if (!blob) {
          reject(new Error("Could not create PNG export."));
          return;
        }

        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(blobUrl), 0);
        resolve();
      }, "image/png");
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not render PNG export."));
    };

    img.src = url;
  });
}

async function downloadAiCompatibleFile(
  filename,
  source,
  width,
  height
) {
  const aiFilename =
    normalizeDownloadFilename(filename, "ai");

  const jsPdfNamespace = window.jspdf;
  const jsPDF = jsPdfNamespace?.jsPDF;

  if (!jsPDF) {
    throw new Error(
      "Illustrator-compatible export library could not be loaded."
    );
  }

  const parser = new DOMParser();
  const parsed = parser.parseFromString(
    source,
    "image/svg+xml"
  );

  const svgElement = parsed.documentElement;

  if (
    !svgElement ||
    svgElement.nodeName.toLowerCase() !== "svg"
  ) {
    throw new Error(
      "Could not prepare vector artwork for Illustrator export."
    );
  }

  const pageWidth = Math.max(1, Number(width));
  const pageHeight = Math.max(1, Number(height));

  const pdf = new jsPDF({
    orientation:
      pageWidth >= pageHeight
        ? "landscape"
        : "portrait",
    unit: "px",
    format: [
      pageWidth,
      pageHeight
    ],
    hotfixes: ["px_scaling"],
    compress: true
  });

  if (typeof pdf.svg !== "function") {
    throw new Error(
      "Illustrator-compatible SVG conversion library could not be loaded."
    );
  }

  await pdf.svg(
    svgElement,
    {
      x: 0,
      y: 0,
      width: pageWidth,
      height: pageHeight
    }
  );

  const pdfBlob = pdf.output("blob");

  /*
   * Modern Illustrator AI files can contain PDF-compatible vector syntax.
   * This export intentionally writes that interoperable vector layer and uses
   * the .ai extension. It does not attempt to fabricate Adobe's private PGF
   * editing data.
   */
  const aiBuffer = await pdfBlob.arrayBuffer();

  /*
   * The payload is the PDF-compatible vector portion Illustrator can open,
   * but the download itself is intentionally presented as an Illustrator
   * document so browsers do not rename/classify the exported file as .pdf.
   */
  const aiBlob = new Blob(
    [aiBuffer],
    { type: "application/illustrator" }
  );

  const url = URL.createObjectURL(aiBlob);
  const link = document.createElement("a");
  link.href = url;
  link.download = aiFilename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(
    () => URL.revokeObjectURL(url),
    0
  );

  return aiFilename;
}

async function downloadExport() {
  try {
    const format = exportFormat.value;
    const scope = exportScope.value;
    const filename = normalizeDownloadFilename(exportFilename.value, format);
    const { source, width, height } = buildExportSvg(scope, exportIncludeBackground.checked);

    if (format === "svg") {
      downloadSvgFile(filename, source);
    } else if (format === "png") {
      const pngResult =
        await downloadPngResolutionSet(
          filename,
          source,
          width,
          height
        );

      exportMessage.textContent =
        pngResult.count > 1
          ? `Exported ${pngResult.count} PNG resolutions • ${pngResult.filename}`
          : `Exported ${pngResult.filename}`;

      return;
    } else if (format === "ai") {
      const aiFilename =
        await downloadAiCompatibleFile(
          filename,
          source,
          width,
          height
        );

      exportMessage.textContent =
        `Exported ${aiFilename} • Illustrator-compatible vector`;
      return;
    } else {
      throw new Error(
        `Unsupported export format: ${format}`
      );
    }

    exportMessage.textContent =
      `Exported ${filename}`;
  } catch (error) {
    console.error(error);
    exportMessage.textContent = error.message || "Export failed.";
    alert(error.message || "Export failed.");
  }
}

document.querySelector("#exportBtn").addEventListener("click", openExportModal);
document.querySelector("#closeExport").addEventListener("click", closeExportModal);
downloadExportBtn.addEventListener("click", downloadExport);

[exportFormat, exportScope, exportIncludeBackground].forEach(control => {
  control.addEventListener("input", updateExportPreview);
  control.addEventListener("change", updateExportPreview);
});

[pngResolutionPreset, pngCustomSizes].forEach(control => {
  control.addEventListener("input", updateExportPreview);
  control.addEventListener("change", updateExportPreview);
});

exportFilename.addEventListener("input", () => {
  if (!exportMessage.textContent) {
    updateExportPreview();
  }
});

function showRightPanel(panelName) {
  document.querySelectorAll(".right-panel-view[data-panel]").forEach(view => {
    view.classList.toggle(
      "active",
      view.dataset.panel === panelName
    );
  });

  document.querySelectorAll("[data-panel-view]").forEach(tab => {
    const active =
      tab.dataset.panelView === panelName;

    tab.classList.toggle("active", active);
    tab.setAttribute(
      "aria-selected",
      active ? "true" : "false"
    );
  });

  document
    .querySelectorAll('[data-command="show-properties"]')
    .forEach(button => {
      button.querySelector("span").textContent =
        panelName === "properties" ? "✓" : "";
    });

  document
    .querySelectorAll('[data-command="show-layers"]')
    .forEach(button => {
      button.querySelector("span").textContent =
        panelName === "layers" ? "✓" : "";
    });

  if (panelName === "history") {
    renderHistoryPanel();
  }
}

document.querySelectorAll("[data-panel-view]").forEach(tab => {
  tab.addEventListener("click", () => {
    showRightPanel(tab.dataset.panelView);
  });
});

/* ---------------- CUSTOM COLOR PICKER ---------------- */

const customColorPicker = document.querySelector("#customColorPicker");
const colorField = document.querySelector("#colorField");
const colorFieldHandle = document.querySelector("#colorFieldHandle");
const hueSlider = document.querySelector("#hueSlider");
const hueHandle = document.querySelector("#hueHandle");
const colorPreview = document.querySelector("#colorPreview");
const colorHexInput = document.querySelector("#colorHexInput");
const colorRedInput = document.querySelector("#colorRedInput");
const colorGreenInput = document.querySelector("#colorGreenInput");
const colorBlueInput = document.querySelector("#colorBlueInput");
const closeColorPickerButton = document.querySelector("#closeColorPicker");
const colorEyedropperButton = document.querySelector("#colorEyedropperButton");
const addCustomSwatchButton = document.querySelector("#addCustomSwatchButton");
const clearCustomSwatchesButton = document.querySelector("#clearCustomSwatchesButton");
const customSwatches = document.querySelector("#customSwatches");

let activeColorTarget = null;
let pickerHue = 0;
let pickerSaturation = 1;
let pickerValue = 1;
let colorEyedropperActive = false;
let customColorSwatchValues = [];

const CUSTOM_COLOR_SWATCHES_STORAGE_KEY =
  "vectorStudio.customColorSwatches";

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function normalizeHexColor(value) {
  const raw = String(value || "").trim();

  if (/^#[0-9a-f]{6}$/i.test(raw)) {
    return raw.toLowerCase();
  }

  if (/^#[0-9a-f]{3}$/i.test(raw)) {
    return (
      "#" +
      raw.slice(1).split("").map(char => char + char).join("")
    ).toLowerCase();
  }

  return null;
}

function hexToRgb(hex) {
  const normalized = normalizeHexColor(hex) || "#000000";
  const value = parseInt(normalized.slice(1), 16);

  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255
  };
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b]
    .map(value =>
      Math.max(0, Math.min(255, Math.round(value)))
        .toString(16)
        .padStart(2, "0")
    )
    .join("");
}

function rgbToHsv(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let h = 0;

  if (delta) {
    if (max === r) h = ((g - b) / delta) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;

    h *= 60;
    if (h < 0) h += 360;
  }

  return {
    h,
    s: max === 0 ? 0 : delta / max,
    v: max
  };
}

function hsvToRgb(h, s, v) {
  const wrappedHue = ((h % 360) + 360) % 360;
  const c = v * s;
  const x = c * (1 - Math.abs(((wrappedHue / 60) % 2) - 1));
  const m = v - c;

  let rp = 0;
  let gp = 0;
  let bp = 0;

  if (wrappedHue < 60) [rp, gp, bp] = [c, x, 0];
  else if (wrappedHue < 120) [rp, gp, bp] = [x, c, 0];
  else if (wrappedHue < 180) [rp, gp, bp] = [0, c, x];
  else if (wrappedHue < 240) [rp, gp, bp] = [0, x, c];
  else if (wrappedHue < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];

  return {
    r: (rp + m) * 255,
    g: (gp + m) * 255,
    b: (bp + m) * 255
  };
}

function currentPickerHex() {
  const rgb = hsvToRgb(
    pickerHue,
    pickerSaturation,
    pickerValue
  );

  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

function syncColorTrigger(targetId, color) {
  const trigger = document.querySelector(
    `[data-color-target="${targetId}"]`
  );
  if (!trigger) return;

  const normalized = normalizeHexColor(color) || color;
  const swatch = trigger.querySelector(".color-swatch");
  const valueNode = trigger.querySelector(".color-value");

  if (swatch) {
    swatch.style.setProperty("--swatch-color", normalized);
  }

  if (valueNode) {
    valueNode.textContent = String(normalized).toUpperCase();
  }
}

function syncMatchingColorInputs(source) {
  if (source === fill || source === topFill) {
    fill.value = source.value;
    topFill.value = source.value;
    syncColorTrigger("fill", source.value);
    syncColorTrigger("topFill", source.value);
  }

  if (source === stroke || source === topStroke) {
    stroke.value = source.value;
    topStroke.value = source.value;
    syncColorTrigger("stroke", source.value);
    syncColorTrigger("topStroke", source.value);
  }

  if (source === canvasBackground) {
    syncColorTrigger("canvasBackground", source.value);
  }

  if (source === gradientStart || source === gradientEnd) {
    syncColorTrigger(source.id, source.value);
  }
}

function clampRgbChannel(value) {
  const number =
    Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(
      255,
      Math.round(number)
    )
  );
}

function pickerRgbInputs() {
  return [
    colorRedInput,
    colorGreenInput,
    colorBlueInput
  ];
}

function currentPickerRgb() {
  const rgb =
    hsvToRgb(
      pickerHue,
      pickerSaturation,
      pickerValue
    );

  return {
    r:
      clampRgbChannel(rgb.r),
    g:
      clampRgbChannel(rgb.g),
    b:
      clampRgbChannel(rgb.b)
  };
}

function syncRgbInputsFromPicker() {
  if (
    !colorRedInput ||
    !colorGreenInput ||
    !colorBlueInput
  ) {
    return;
  }

  const rgb =
    currentPickerRgb();

  colorRedInput.value =
    String(rgb.r);

  colorGreenInput.value =
    String(rgb.g);

  colorBlueInput.value =
    String(rgb.b);
}

function rgbInputsHex() {
  if (
    !colorRedInput ||
    !colorGreenInput ||
    !colorBlueInput
  ) {
    return currentPickerHex();
  }

  return rgbToHex(
    clampRgbChannel(
      colorRedInput.value
    ),
    clampRgbChannel(
      colorGreenInput.value
    ),
    clampRgbChannel(
      colorBlueInput.value
    )
  );
}

function applyRgbInputsToPicker(
  record = false
) {
  const hex =
    rgbInputsHex();

  setPickerFromHex(hex);
  applyCustomColorLive(
    hex,
    record
  );
}

function refreshColorPickerUI() {
  const hueRgb = hsvToRgb(pickerHue, 1, 1);
  colorField.style.background = rgbToHex(
    hueRgb.r,
    hueRgb.g,
    hueRgb.b
  );

  colorFieldHandle.style.left = `${pickerSaturation * 100}%`;
  colorFieldHandle.style.top = `${(1 - pickerValue) * 100}%`;
  hueHandle.style.left = `${(pickerHue / 360) * 100}%`;

  const hex = currentPickerHex();
  colorPreview.style.background = hex;
  colorHexInput.value = hex.toUpperCase();
  syncRgbInputsFromPicker();
}

function setPickerFromHex(hex) {
  const normalized = normalizeHexColor(hex);
  if (!normalized) return false;

  const rgb = hexToRgb(normalized);
  const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);

  pickerHue = hsv.h;
  pickerSaturation = hsv.s;
  pickerValue = hsv.v;
  refreshColorPickerUI();
  return true;
}


function loadCustomColorSwatches() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(
        CUSTOM_COLOR_SWATCHES_STORAGE_KEY
      ) || "[]"
    );

    customColorSwatchValues =
      Array.isArray(stored)
        ? stored
            .map(normalizeHexColor)
            .filter(Boolean)
            .filter(
              (color, index, values) =>
                values.indexOf(color) === index
            )
            .slice(0, 32)
        : [];
  } catch {
    customColorSwatchValues = [];
  }

  renderCustomColorSwatches();
}

function saveCustomColorSwatches() {
  try {
    localStorage.setItem(
      CUSTOM_COLOR_SWATCHES_STORAGE_KEY,
      JSON.stringify(
        customColorSwatchValues
      )
    );
  } catch {
    // Swatches still work for the current session.
  }
}

function renderCustomColorSwatches() {
  if (!customSwatches) return;

  customSwatches.replaceChildren();

  customColorSwatchValues.forEach(color => {
    const button =
      document.createElement("button");

    button.type = "button";
    button.className = "custom-swatch";
    button.style.background = color;
    button.title =
      `${color.toUpperCase()} · Right-click to remove`;
    button.setAttribute(
      "aria-label",
      `Use custom swatch ${color}`
    );

    button.addEventListener(
      "click",
      event => {
        event.preventDefault();
        event.stopPropagation();
        setPickerFromHex(color);
        applyCustomColorLive(
          color,
          true
        );
      }
    );

    button.addEventListener(
      "contextmenu",
      event => {
        event.preventDefault();
        event.stopPropagation();

        customColorSwatchValues =
          customColorSwatchValues.filter(
            value => value !== color
          );

        saveCustomColorSwatches();
        renderCustomColorSwatches();
      }
    );

    customSwatches.appendChild(
      button
    );
  });
}

function addCurrentColorAsSwatch() {
  const color =
    normalizeHexColor(
      currentPickerHex()
    );

  if (!color) return;

  customColorSwatchValues = [
    color,
    ...customColorSwatchValues.filter(
      value => value !== color
    )
  ].slice(0, 32);

  saveCustomColorSwatches();
  renderCustomColorSwatches();
}

function stopColorEyedropper() {
  colorEyedropperActive = false;
  document.body.classList.remove(
    "color-eyedropper-active"
  );

  if (colorEyedropperButton) {
    colorEyedropperButton.classList.remove(
      "active"
    );
  }
}

function startColorEyedropper() {
  colorEyedropperActive = true;
  document.body.classList.add(
    "color-eyedropper-active"
  );

  if (colorEyedropperButton) {
    colorEyedropperButton.classList.add(
      "active"
    );
  }
}

function cssColorToHex(value) {
  const normalized =
    normalizeHexColor(value);

  if (normalized) {
    return normalized;
  }

  const raw =
    String(value || "").trim();

  const match = raw.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/
  );

  if (!match) return null;

  return rgbToHex(
    Number(match[1]),
    Number(match[2]),
    Number(match[3])
  );
}

function sampledArtworkColor(target) {
  if (!target) return null;

  const artworkNode =
    target.closest?.(
      "#art [data-object='true'], " +
      "#art [data-group-child='true'], " +
      "#art path, #art rect, #art ellipse, " +
      "#art polygon, #art line, #art text"
    );

  if (artworkNode) {
    const computed =
      getComputedStyle(
        artworkNode
      );

    const fillValue =
      artworkNode.getAttribute(
        "fill"
      ) || computed.fill;

    const fillColor =
      fillValue !== "none"
        ? cssColorToHex(fillValue)
        : null;

    if (fillColor) return fillColor;

    const strokeValue =
      artworkNode.getAttribute(
        "stroke"
      ) || computed.stroke;

    const strokeColor =
      strokeValue !== "none"
        ? cssColorToHex(strokeValue)
        : null;

    if (strokeColor) {
      return strokeColor;
    }
  }

  if (
    target === art ||
    target.closest?.("#art")
  ) {
    return (
      cssColorToHex(
        canvasBackground.value
      ) ||
      "#ffffff"
    );
  }

  return null;
}

function sampleColorAtPoint(
  clientX,
  clientY
) {
  const pickerWasHidden =
    customColorPicker.classList.contains(
      "hidden"
    );

  if (!pickerWasHidden) {
    customColorPicker.style.visibility =
      "hidden";
  }

  const target =
    document.elementFromPoint(
      clientX,
      clientY
    );

  if (!pickerWasHidden) {
    customColorPicker.style.removeProperty(
      "visibility"
    );
  }

  return sampledArtworkColor(target);
}

function positionColorPicker(trigger) {
  const rect = trigger.getBoundingClientRect();
  const width = 270;
  const estimatedHeight = 458;

  let left = rect.left;
  let top = rect.bottom + 6;

  if (left + width > window.innerWidth - 8) {
    left = window.innerWidth - width - 8;
  }

  if (top + estimatedHeight > window.innerHeight - 8) {
    top = Math.max(8, rect.top - estimatedHeight - 6);
  }

  customColorPicker.style.left = `${Math.max(8, left)}px`;
  customColorPicker.style.top = `${Math.max(8, top)}px`;
}

function openCustomColorPicker(targetId, trigger) {
  activeColorTarget = document.querySelector(`#${targetId}`);
  if (!activeColorTarget) return;

  setPickerFromHex(activeColorTarget.value || "#000000");
  customColorPicker.classList.remove("hidden");
  positionColorPicker(trigger);
}

function closeCustomColorPicker() {
  stopColorEyedropper();
  customColorPicker.classList.add("hidden");
  activeColorTarget = null;
}

function applyCustomColorLive(color = currentPickerHex(), record = false) {
  if (!activeColorTarget) return;

  const normalized =
    normalizeHexColor(color) ||
    currentPickerHex();

  activeColorTarget.value = normalized;
  syncMatchingColorInputs(activeColorTarget);

  activeColorTarget.dispatchEvent(
    new Event("input", { bubbles: true })
  );

  if (
    activeColorTarget === gradientStart ||
    activeColorTarget === gradientEnd
  ) {
    updateGradientEditorVisuals();
    applyGradientEditorToSelection(false);
  }

  if (record) {
    activeColorTarget.dispatchEvent(
      new Event("change", { bubbles: true })
    );
  }
}

function updateColorFieldFromPointer(event) {
  const rect = colorField.getBoundingClientRect();
  pickerSaturation = clamp01(
    (event.clientX - rect.left) / rect.width
  );
  pickerValue = 1 - clamp01(
    (event.clientY - rect.top) / rect.height
  );
  refreshColorPickerUI();
  applyCustomColorLive();
}

function updateHueFromPointer(event) {
  const rect = hueSlider.getBoundingClientRect();
  pickerHue = clamp01(
    (event.clientX - rect.left) / rect.width
  ) * 360;
  refreshColorPickerUI();
  applyCustomColorLive();
}

if (
  customColorPicker &&
  colorField &&
  colorFieldHandle &&
  hueSlider &&
  hueHandle &&
  colorPreview &&
  colorHexInput &&
  colorRedInput &&
  colorGreenInput &&
  colorBlueInput &&
  closeColorPickerButton
) {
  document.querySelectorAll("[data-color-target]").forEach(trigger => {
    trigger.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      openCustomColorPicker(
        trigger.dataset.colorTarget,
        trigger
      );
    });
  });

  colorField.addEventListener("pointerdown", event => {
  colorField.setPointerCapture(event.pointerId);
  updateColorFieldFromPointer(event);
});

colorField.addEventListener("pointermove", event => {
  if (!colorField.hasPointerCapture(event.pointerId)) return;
  updateColorFieldFromPointer(event);
});

hueSlider.addEventListener("pointerdown", event => {
  hueSlider.setPointerCapture(event.pointerId);
  updateHueFromPointer(event);
});

hueSlider.addEventListener("pointermove", event => {
  if (!hueSlider.hasPointerCapture(event.pointerId)) return;
  updateHueFromPointer(event);
});

colorHexInput.addEventListener("input", () => {
  if (setPickerFromHex(colorHexInput.value)) {
    applyCustomColorLive(colorHexInput.value);
  }
});

colorHexInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyCustomColorLive(colorHexInput.value, true);
    closeCustomColorPicker();
  }

  if (event.key === "Escape") {
    event.preventDefault();
    closeCustomColorPicker();
  }
});

pickerRgbInputs().forEach(
  input => {
    input.addEventListener(
      "input",
      () => {
        /*
         * Keep fields usable while typing. A blank channel temporarily acts
         * as zero; blur/commit normalizes it to the final integer value.
         */
        applyRgbInputsToPicker(
          false
        );
      }
    );

    input.addEventListener(
      "change",
      () => {
        input.value =
          String(
            clampRgbChannel(
              input.value
            )
          );

        applyRgbInputsToPicker(
          true
        );
      }
    );

    input.addEventListener(
      "keydown",
      event => {
        if (
          event.key ===
          "Enter"
        ) {
          event.preventDefault();

          input.value =
            String(
              clampRgbChannel(
                input.value
              )
            );

          applyRgbInputsToPicker(
            true
          );

          closeCustomColorPicker();
        }

        if (
          event.key ===
          "Escape"
        ) {
          event.preventDefault();
          closeCustomColorPicker();
        }
      }
    );
  }
);

document.querySelectorAll("[data-preset-color]").forEach(button => {
  button.addEventListener("click", () => {
    setPickerFromHex(button.dataset.presetColor);
    applyCustomColorLive(button.dataset.presetColor, true);
  });
});



if (addCustomSwatchButton) {
  addCustomSwatchButton.addEventListener(
    "click",
    event => {
      event.preventDefault();
      event.stopPropagation();
      addCurrentColorAsSwatch();
    }
  );
}

if (clearCustomSwatchesButton) {
  clearCustomSwatchesButton.addEventListener(
    "click",
    event => {
      event.preventDefault();
      event.stopPropagation();
      customColorSwatchValues = [];
      saveCustomColorSwatches();
      renderCustomColorSwatches();
    }
  );
}

if (colorEyedropperButton) {
  colorEyedropperButton.addEventListener(
    "click",
    event => {
      event.preventDefault();
      event.stopPropagation();

      if (colorEyedropperActive) {
        stopColorEyedropper();
      } else {
        startColorEyedropper();
      }
    }
  );
}

loadCustomColorSwatches();

closeColorPickerButton.addEventListener("click", () => {
  applyCustomColorLive(currentPickerHex(), true);
  closeCustomColorPicker();
});

document.addEventListener("pointerdown", event => {
  if (customColorPicker.classList.contains("hidden")) return;

  if (colorEyedropperActive) {
    if (customColorPicker.contains(event.target)) {
      return;
    }

    const sampledColor =
      sampleColorAtPoint(
        event.clientX,
        event.clientY
      );

    event.preventDefault();
    event.stopPropagation();

    if (sampledColor) {
      setPickerFromHex(sampledColor);
      applyCustomColorLive(
        sampledColor,
        true
      );
    }

    stopColorEyedropper();
    return;
  }

  if (
    customColorPicker.contains(event.target) ||
    event.target.closest("[data-color-target]")
  ) {
    return;
  }

  applyCustomColorLive(currentPickerHex(), true);
  closeCustomColorPicker();
});

  window.addEventListener("resize", () => {
  if (!customColorPicker.classList.contains("hidden")) {
    applyCustomColorLive(currentPickerHex(), true);
  }
  closeCustomColorPicker();
});
} else {
  console.warn("Custom color picker could not initialize because required UI elements are missing.");
}


document.addEventListener(
  "keydown",
  event => {
    if (
      event.key === "Escape" &&
      colorEyedropperActive
    ) {
      event.preventDefault();
      event.stopPropagation();
      stopColorEyedropper();
    }
  },
  true
);



/* ---------------- MENU BAR ---------------- */

document.querySelectorAll(".menu-trigger").forEach(trigger => {
  trigger.addEventListener("click", event => {
    event.stopPropagation();
    const menu = trigger.closest(".menu");
    document.querySelectorAll(".menu.open").forEach(m => {
      if (m !== menu) m.classList.remove("open");
    });
    menu.classList.toggle("open");
  });
});

document.addEventListener("click", () => {
  document.querySelectorAll(".menu.open").forEach(m => m.classList.remove("open"));
});


function clearHelpSearchHighlights() {
  helpGuideContent
    .querySelectorAll("mark[data-help-highlight]")
    .forEach(mark => {
      mark.replaceWith(
        document.createTextNode(
          mark.textContent
        )
      );
    });

  helpGuideContent.normalize();
}

function highlightHelpMatches(
  section,
  query
) {
  if (!query) return;

  const escaped =
    query.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

  const expression =
    new RegExp(
      escaped,
      "gi"
    );

  const walker =
    document.createTreeWalker(
      section,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          if (
            !node.nodeValue
              .toLowerCase()
              .includes(
                query.toLowerCase()
              )
          ) {
            return NodeFilter.FILTER_REJECT;
          }

          if (
            node.parentElement?.closest(
              "script, style, mark"
            )
          ) {
            return NodeFilter.FILTER_REJECT;
          }

          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

  const nodes = [];

  while (walker.nextNode()) {
    nodes.push(
      walker.currentNode
    );
  }

  nodes.forEach(node => {
    const text =
      node.nodeValue;

    let lastIndex = 0;
    let match;
    const fragment =
      document.createDocumentFragment();

    expression.lastIndex = 0;

    while (
      (
        match =
          expression.exec(text)
      )
    ) {
      if (
        match.index >
        lastIndex
      ) {
        fragment.append(
          document.createTextNode(
            text.slice(
              lastIndex,
              match.index
            )
          )
        );
      }

      const mark =
        document.createElement(
          "mark"
        );

      mark.dataset.helpHighlight =
        "true";

      mark.textContent =
        match[0];

      fragment.append(mark);

      lastIndex =
        match.index +
        match[0].length;

      if (
        match[0].length === 0
      ) {
        expression.lastIndex += 1;
      }
    }

    if (
      lastIndex <
      text.length
    ) {
      fragment.append(
        document.createTextNode(
          text.slice(
            lastIndex
          )
        )
      );
    }

    node.replaceWith(fragment);
  });
}

function selectHelpTopic(
  id,
  {
    scroll = true
  } = {}
) {
  const target =
    document.getElementById(id);

  if (
    !target ||
    target.classList.contains(
      "search-hidden"
    )
  ) {
    return;
  }

  helpGuideNav
    .querySelectorAll(
      ".help-nav-item"
    )
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.helpTarget ===
          id
      );
    });

  if (scroll) {
    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

function filterHelpGuide() {
  clearHelpSearchHighlights();

  const query =
    helpGuideSearch.value
      .trim()
      .toLowerCase();

  clearHelpGuideSearch.hidden =
    !query;

  const sections =
    [...helpGuideContent.querySelectorAll(
      "[data-help-topic]"
    )];

  let matches = 0;

  sections.forEach(section => {
    const haystack =
      section.textContent
        .toLowerCase();

    const visible =
      !query ||
      haystack.includes(query);

    section.classList.toggle(
      "search-hidden",
      !visible
    );

    const navButton =
      helpGuideNav.querySelector(
        `[data-help-target="${section.id}"]`
      );

    navButton?.classList.toggle(
      "search-hidden",
      !visible
    );

    if (visible) {
      matches += 1;

      if (query) {
        highlightHelpMatches(
          section,
          query
        );
      }
    }
  });

  helpNoResults.hidden =
    matches !== 0;

  helpSearchSummary.hidden =
    !query ||
    matches === 0;

  if (
    query &&
    matches > 0
  ) {
    helpSearchSummary.textContent =
      `${matches} help topic${matches === 1 ? "" : "s"} matching “${helpGuideSearch.value.trim()}”`;

    const firstVisible =
      sections.find(section =>
        !section.classList.contains(
          "search-hidden"
        )
      );

    if (firstVisible) {
      selectHelpTopic(
        firstVisible.id,
        { scroll: false }
      );

      helpGuideContent.scrollTop =
        0;
    }
  } else if (!query) {
    sections.forEach(section =>
      section.classList.remove(
        "search-hidden"
      )
    );

    helpGuideNav
      .querySelectorAll(
        ".help-nav-item"
      )
      .forEach(button =>
        button.classList.remove(
          "search-hidden"
        )
      );

    selectHelpTopic(
      "getting-started",
      { scroll: false }
    );
  }
}

function openHelpGuide(
  topic = "getting-started"
) {
  helpGuideModal.hidden =
    false;

  helpGuideSearch.value =
    "";

  filterHelpGuide();

  requestAnimationFrame(() => {
    selectHelpTopic(
      topic,
      { scroll: false }
    );

    helpGuideContent.scrollTop =
      0;

    helpGuideSearch.focus();
  });
}

function closeHelpGuide() {
  helpGuideModal.hidden =
    true;

  helpGuideSearch.value =
    "";

  filterHelpGuide();
}

helpGuideNav.addEventListener(
  "click",
  event => {
    const button =
      event.target.closest(
        "[data-help-target]"
      );

    if (!button) return;

    selectHelpTopic(
      button.dataset.helpTarget
    );
  }
);

helpGuideSearch.addEventListener(
  "input",
  filterHelpGuide
);

clearHelpGuideSearch.addEventListener(
  "click",
  () => {
    helpGuideSearch.value =
      "";

    filterHelpGuide();
    helpGuideSearch.focus();
  }
);

closeHelpGuideButton.addEventListener(
  "click",
  closeHelpGuide
);

helpGuideModal.addEventListener(
  "pointerdown",
  event => {
    if (
      event.target ===
      helpGuideModal
    ) {
      closeHelpGuide();
    }
  }
);

helpGuideModal.addEventListener(
  "keydown",
  event => {
    if (
      event.key === "Escape"
    ) {
      event.preventDefault();
      closeHelpGuide();
    }
  }
);


function runCommand(command) {
  if (command === "undo") {
    undo();
    return;
  }

  if (command === "redo") {
    redo();
    return;
  }

  if (command === "new") {
    newCanvasTab();
  }
  if (command === "open-project") openProjectPicker();
  if (command === "import-image") openImagePicker();
  if (command === "save-project") saveProject();
  if (command === "export") openExportModal();
  if (command === "align-left") alignSelectedObjects("left");
  if (command === "align-h-center") alignSelectedObjects("h-center");
  if (command === "align-right") alignSelectedObjects("right");
  if (command === "align-top") alignSelectedObjects("top");
  if (command === "align-v-center") alignSelectedObjects("v-center");
  if (command === "align-bottom") alignSelectedObjects("bottom");
  if (command === "distribute-horizontal") distributeSelectedObjects("horizontal");
  if (command === "distribute-vertical") distributeSelectedObjects("vertical");
  if (command === "group") groupSelected();
  if (command === "ungroup") ungroupSelected();
  if (command === "convert-to-path") convertSelectedToPath();
  if (command === "offset-path") openOffsetPathModal();
  if (command === "repeat-grid") {
    createRepeatGridFromSelected();
    syncRepeatGridPanel();
  }
  if (command === "geometry-constraints") {
    geometryConstraintsPanelRequested =
      !geometryConstraintsPanelRequested;

    if (
      geometryConstraintsPanelRequested
    ) {
      if (
        activeTool !==
          "vertex"
      ) {
        setTool(
          "vertex"
        );
      }

      beginConstraintMaker();
    }

    syncGeometryConstraintsPanel();

    toolStatus.textContent =
      geometryConstraintsPanelRequested
        ? "Path Constraints: select 2 or 3 vertices"
        : "Path Constraints closed";
  }

  if (command === "art-brush") {
    artBrushPanelRequested =
      !artBrushPanelRequested;

    syncArtBrushPanel();

    toolStatus.textContent =
      artBrushPanelRequested
        ? "Vector Art Brush panel open"
        : "Vector Art Brush panel closed";
  }

  if (command === "3d-extrude") {
    if (selectedThreeDExtrude()) {
      threeDPanelRequested =
        !threeDPanelRequested;

      if (
        !threeDPanelRequested
      ) {
        threeDOrbitDrag =
          null;
        threeDSelectedFace =
          null;
      } else {
        threeDSelectedFace =
          threeDSelectedFace ||
          "front";
      }

      syncThreeDPanel();

      if (
        threeDPanelRequested
      ) {
        syncAppearanceControlsToThreeDFace(
          selectedThreeDExtrude(),
          threeDSelectedFace
        );
      }

      drawSelection();

      toolStatus.textContent =
        threeDPanelRequested
          ? "3D Extrude editing active"
          : "3D Extrude editing hidden";
    } else {
      createThreeDExtrudeFromSelected();
      syncThreeDPanel();
    }
  }

  if (command === "repeat-along-path") {
    if (selectedPathRepeat()) {
      pathRepeatPanelRequested =
        !pathRepeatPanelRequested;

      if (
        !pathRepeatPanelRequested
      ) {
        if (pathRepeatShapeEdit) {
          endPathRepeatShapeEdit({
            selectRepeat: true,
            keepPanel: false
          });
        }

        pathRepeatGuideEdit =
          false;
        pathRepeatGuideDrag =
          null;
      }

      syncPathRepeatPanel();
      drawSelection();

      toolStatus.textContent =
        pathRepeatPanelRequested
          ? "Repeat Along Path editing active"
          : "Repeat Along Path editing hidden";
    } else {
      createPathRepeatFromSelected();
      syncPathRepeatPanel();
    }
  }

  if (command === "radial-repeat") {
    if (selectedRadialRepeat()) {
      radialRepeatPanelRequested =
        !radialRepeatPanelRequested;

      if (!radialRepeatPanelRequested) {
        radialRepeatCenterDrag =
          null;

        radialRepeatCenterPick =
          null;

        radialRepeatPanel.hidden =
          true;

        clearSnapGuides();

        toolStatus.textContent =
          "Radial Repeat editing hidden";
      } else {
        toolStatus.textContent =
          "Radial Repeat editing active";
      }

      syncRadialRepeatPanel();
      drawSelection();
    } else {
      createRadialRepeatFromSelected();
      syncRadialRepeatPanel();
    }
  }
  if (command === "cut") cutSelected();
  if (command === "copy") copySelected();
  if (command === "paste") pasteClipboard();
  if (command === "duplicate") duplicateSelected();
  if (command === "repeat-action") repeatLastAction();
  if (command === "delete") deleteSelected();
  if (command === "deselect") deselect();
  if (command === "bring-front" && selectedItems.length) {
    bringSelectedToFront();
  }
  if (command === "send-back" && selectedItems.length) {
    sendSelectedToBack();
  }
  if (command === "shape-builder") {
    setTool("shapeBuilder");
  }
  if (command === "select-next") {
    const items = [...art.querySelectorAll("[data-object='true']")]
      .filter(isLayerInteractive);
    if (!items.length) return;
    const i = selected ? items.indexOf(selected) : -1;
    selectElement(items[(i + 1) % items.length]);
  }
  if (command === "smart-guides") toggleSnapSetting("smartGuides");
  if (command === "snap-guides") toggleSnapSetting("guides");
  if (command === "snap-grid") toggleSnapSetting("grid");
  if (command === "snap-object-edges") toggleSnapSetting("objectEdges");
  if (command === "snap-object-centers") toggleSnapSetting("objectCenters");
  if (command === "snap-canvas-edges") toggleSnapSetting("canvasEdges");
  if (command === "snap-canvas-center") toggleSnapSetting("canvasCenter");
  if (command === "snap-rotation") toggleSnapSetting("rotation");
  if (command === "zoom-in") setZoom(zoom + 0.1);
  if (command === "zoom-out") setZoom(zoom - 0.1);
  if (command === "zoom-fit" || command === "zoom-100") setZoom(1);
  if (command === "theme-dark") {
    setApplicationTheme("dark");
  }
  if (command === "theme-light") {
    setApplicationTheme("light");
  }
  if (command === "theme-high-contrast") {
    setApplicationTheme("high-contrast");
  }
  if (command === "toggle-rulers") {
    setRulersVisible(!rulersVisible);
  }
  if (command === "toggle-guides") {
    setGuidesVisible(!guidesVisible);
  }
  if (command === "lock-guides") {
    setGuidesLocked(!guidesLocked);
  }
  if (command === "clear-guides") {
    clearGuides();
  }
  if (command === "show-properties") {
    showRightPanel("properties");
  }
  if (command === "show-layers") {
    showRightPanel("layers");
  }
  if (command === "show-history") {
    showHistoryPanel();
  }
  if (command === "help-guide") {
    openHelpGuide();
  }
  if (command === "about") {
    alert("Vector Studio — browser-based SVG vector editor.");
  }

  renderLayers();
}

document.querySelectorAll("[data-command]").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    runCommand(button.dataset.command);
    document.querySelectorAll(".menu.open").forEach(m => m.classList.remove("open"));
  });
});

repeatActionCopyRow?.addEventListener(
  "click",
  event => {
    event.stopPropagation();
  }
);

repeatActionCopy?.addEventListener(
  "change",
  () => {
    try {
      localStorage.setItem(
        "vectorStudio.repeatActionCopy",
        repeatActionCopy.checked
          ? "true"
          : "false"
      );
    } catch {}
  }
);

if (repeatActionCopy) {
  try {
    repeatActionCopy.checked =
      localStorage.getItem(
        "vectorStudio.repeatActionCopy"
      ) === "true";
  } catch {}
}

updateRepeatActionMenuState();

/* ---------------- KEYBOARD ---------------- */

window.addEventListener("keydown", event => {
  if (
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !event.target.closest(
      "input, textarea, select, [contenteditable='true']"
    ) &&
    selectedRadialRepeat()
  ) {
    if (commitSelectedRadialRepeat()) {
      event.preventDefault();
      return;
    }
  }

  if (
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !event.target.closest(
      "input, textarea, select, [contenteditable='true']"
    ) &&
    selectedPathRepeat() &&
    pathRepeatPanelRequested
  ) {
    if (commitSelectedPathRepeat()) {
      event.preventDefault();
      return;
    }
  }

  if (
    event.key === "Enter" &&
    !event.shiftKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !event.target.closest(
      "input, textarea, select, [contenteditable='true']"
    ) &&
    selectedThreeDExtrude() &&
    threeDPanelRequested
  ) {
    if (commitSelectedThreeDExtrude()) {
      event.preventDefault();
      return;
    }
  }

  if (event.key === "Shift") {
    shiftDown = true;
  }

  if (event.key === "Alt") {
    shapeBuilderAltHeld = true;

    if (activeTool === "shapeBuilder") {
      drawShapeBuilderHover();
    }
  }

  if (
    pendingShape &&
    ["rect", "ellipse", "polygon", "line"].includes(pendingShape.tagName)
  ) {
    const current = lastPointerPosition || startPoint;

    if (current) {
      const snapped = snapShapeCreationPoint(
        current,
        shiftDown,
        event.altKey
      );

      updatePendingShape(
        snapped,
        shiftDown,
        event.altKey
      );
      drawSnapGuides();
    }
  }
});

window.addEventListener("keyup", event => {
  if (event.key === "Shift") {
    shiftDown = false;
  }

  if (event.key === "Alt") {
    shapeBuilderAltHeld = false;
    drawShapeBuilderHover();
    updateShapeBuilderSubtractCursor(null);
  }

  if (
    pendingShape &&
    ["rect", "ellipse", "polygon", "line"].includes(pendingShape.tagName)
  ) {
    const current = lastPointerPosition || startPoint;

    if (current) {
      const snapped = snapShapeCreationPoint(
        current,
        shiftDown,
        event.altKey
      );

      updatePendingShape(
        snapped,
        shiftDown,
        event.altKey
      );
      drawSnapGuides();
    }
  }
});


document.addEventListener(
  "keydown",
  event => {
    if (
      event.key === "Escape" &&
      (
        constraintMakerActive ||
        constraintMakerPlacement ||
        constraintMakerPendingPlacement ||
        !constraintValuePopup.hidden
      )
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
      cancelConstraintMaking();
    }
  },
  true
);

constraintValuePopupInput.addEventListener(
  "keydown",
  event => {
    if (
      event.key === "Enter"
    ) {
      event.preventDefault();
      event.stopPropagation();
      if (
        constraintMakerPendingPlacement?.mode === "angle"
      ) {
        commitAngleConstraintValueEntry();
      } else {
        commitConstraintValueEntry();
      }

      return;
    }

    if (
      event.key === "Escape"
    ) {
      event.preventDefault();
      event.stopPropagation();
      cancelConstraintMaking();
    }
  }
);

document.addEventListener("keydown", event => {
  const element = document.activeElement;

  if (
    event.key === "F1" &&
    !helpGuideModal.hidden
  ) {
    event.preventDefault();
    return;
  }

  if (
    event.key === "F1"
  ) {
    event.preventDefault();
    openHelpGuide();
    return;
  }

  if (["INPUT", "SELECT", "TEXTAREA"].includes(element.tagName)) return;

  if (event.ctrlKey || event.metaKey) {
    const key = event.key.toLowerCase();

    if (key === "c" && !event.shiftKey) {
      event.preventDefault();
      copySelected();
      return;
    }

    if (key === "x" && !event.shiftKey) {
      event.preventDefault();
      cutSelected();
      return;
    }

    if (key === "v" && !event.shiftKey) {
      event.preventDefault();
      pasteClipboard();
      return;
    }

    if (key === "z" && event.shiftKey) {
      event.preventDefault();
      redo();
      return;
    }

    if (key === "z") {
      event.preventDefault();
      undo();
      return;
    }

    if (key === "y") {
      event.preventDefault();
      redo();
      return;
    }

    if (key === "h") {
      event.preventDefault();
      showHistoryPanel();
      return;
    }

    if (key === "g" && event.shiftKey) {
      event.preventDefault();
      ungroupSelected();
      return;
    }

    if (key === "g") {
      event.preventDefault();
      groupSelected();
      return;
    }

    if (
      key === "d" &&
      event.shiftKey
    ) {
      event.preventDefault();
      repeatLastAction();
      return;
    }

    if (key === "d") {
      event.preventDefault();
      duplicateSelected();
    }
    if (key === "e") {
      event.preventDefault();
      openExportModal();
    }
    if (key === "n") {
      event.preventDefault();
      runCommand("new");
    }
    if (key === "s") {
      event.preventDefault();
      saveProject();
    }
    if (key === "o") {
      event.preventDefault();
      openProjectPicker();
    }
    return;
  }

  const key = event.key.toLowerCase();

  if (key === "v") setTool("select");
  if (key === "a") setTool("vertex");
  if (key === "m" && event.shiftKey) setTool("shapeBuilder");
  if (key === "p") setTool("pen");
  if (key === "b") setTool("freeDraw");
  if (key === "t") setTool("text");
  if (key === "r") setTool("rect");
  if (key === "e") setTool("ellipse");
  if (key === "l") setTool("line");

  if (event.key === "Enter" && activePath) {
    event.preventDefault();
    finishPath();
    return;
  }

  if (event.key === "Escape") {
    if (
      radialRepeatCenterPick
    ) {
      radialRepeatCenterPick =
        null;

      clearSnapGuides();

      document
        .querySelectorAll(
          ".radial-repeat-tool"
        )
        .forEach(
          button =>
            button.classList.remove(
              "active"
            )
        );

      svg.style.cursor =
        activeTool === "select"
          ? "default"
          : "crosshair";

      toolStatus.textContent =
        "Radial Repeat cancelled";

      event.preventDefault();
      return;
    }

    if (
      perspective2Draw
    ) {
      perspective2Draw =
        null;
      drawPerspective2Grid();
      event.preventDefault();
      return;
    }

    if (
      perspective2Drag
    ) {
      perspective2Drag =
        null;
      drawPerspective2Grid();
      event.preventDefault();
      return;
    }

    if (
      imageCropTarget
    ) {
      cancelImageCrop();
      event.preventDefault();
      return;
    }

    if (
      freeDrawPointerId !== null
    ) {
      cancelFreeDrawStroke();
      toolStatus.textContent =
        "Free Draw: cancelled";
      return;
    }

    closeCanvasContextMenu();
    closeCanvasTabContextMenu();

    if (activeTextEdit) {
      finishTextEditing(false);
      return;
    }

    if (textCreateDrag) {
      textCreateDrag.guide?.remove();
      textCreateDrag = null;
      return;
    }

    if (shapeBuilderDrawing) {
      shapeBuilderDrawing = false;
      shapeBuilderPoints = [];
      shapeBuilderHits = [];
      shapeBuilderSubtracting = false;
      resetShapeBuilderRegions();
      drawSelection();
    } else if (activePath) {
      finishPath();
    } else if (pendingShape) {
      pendingShape.remove();
      pendingShape = null;
      startPoint = null;
      selected = null;
      selectedItems = [];
      selectionOverlay.innerHTML = "";
      renderLayers();
    } else {
      deselect();
    }
    return;
  }

  if (event.key === "Delete" || event.key === "Backspace") {
    deleteSelected();
  }
});

/* ---------------- PATH PARSER ----------------
   Used for duplicated/exported paths created by this editor.
*/
function parseSimpleCubicPath(d) {
  if (!d) return [];
  const nums = (d.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi) || []).map(Number);
  const anchors = [];
  if (nums.length < 2) return anchors;

  anchors.push({
    x: nums[0], y: nums[1],
    inX: nums[0], inY: nums[1],
    outX: nums[0], outY: nums[1]
  });

  let i = 2;
  while (i + 5 < nums.length) {
    const prev = anchors[anchors.length - 1];
    prev.outX = nums[i];
    prev.outY = nums[i + 1];

    anchors.push({
      inX: nums[i + 2],
      inY: nums[i + 3],
      x: nums[i + 4],
      y: nums[i + 5],
      outX: nums[i + 4],
      outY: nums[i + 5]
    });

    i += 6;
  }

  return anchors;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function propertySectionKey(section, title) {
  if (section.id) {
    return section.id;
  }

  return (
    "property-" +
    title
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

function initializeCollapsiblePropertySections() {
  const sections = [
    ...propertiesView.querySelectorAll(":scope > .panel-section")
  ];

  const defaultOpenTitles = new Set([
    "Transform",
    "Appearance"
  ]);

  sections.forEach(section => {
    if (section.dataset.collapsibleReady === "true") {
      return;
    }

    const existingHeading =
      section.querySelector(":scope > h3") ||
      section.querySelector(":scope > .transform-heading");

    if (!existingHeading) return;

    const headingText =
      existingHeading.matches("h3")
        ? existingHeading.textContent.trim()
        : existingHeading.querySelector("h3")?.textContent.trim();

    if (!headingText) return;

    const sectionKey = propertySectionKey(
      section,
      headingText
    );

    const storageKey =
      `vector-studio-property-section:${sectionKey}`;

    let open = defaultOpenTitles.has(headingText);

    try {
      const stored = localStorage.getItem(storageKey);

      if (stored === "open") open = true;
      if (stored === "closed") open = false;
    } catch {
      // Storage can be unavailable in restricted/local contexts.
    }

    const header = document.createElement("div");
    header.className = "panel-section-header";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "panel-section-toggle";
    toggle.setAttribute(
      "aria-expanded",
      open ? "true" : "false"
    );

    const chevron = document.createElement("span");
    chevron.className = "panel-section-chevron";
    chevron.textContent = "›";

    const title = document.createElement("span");
    title.className = "panel-section-title";
    title.textContent = headingText;

    toggle.append(
      chevron,
      title
    );

    header.appendChild(toggle);

    /*
     * Transform already has the aspect-ratio link button in its heading.
     * Keep it as a header accessory rather than burying it inside the body.
     */
    if (existingHeading.matches(".transform-heading")) {
      const accessory =
        existingHeading.querySelector("#transformLockAspect");

      if (accessory) {
        accessory.classList.add("panel-section-accessory");
        header.appendChild(accessory);
      }
    }

    const body = document.createElement("div");
    body.className = "panel-section-body";

    const children = [...section.children];

    children.forEach(child => {
      if (child !== existingHeading) {
        body.appendChild(child);
      }
    });

    existingHeading.remove();

    section.replaceChildren(
      header,
      body
    );

    section.dataset.collapsibleReady = "true";
    section.dataset.sectionKey = sectionKey;
    section.classList.toggle(
      "collapsed",
      !open
    );

    toggle.addEventListener("click", () => {
      const nextOpen =
        section.classList.contains("collapsed");

      section.classList.toggle(
        "collapsed",
        !nextOpen
      );

      toggle.setAttribute(
        "aria-expanded",
        nextOpen ? "true" : "false"
      );

      try {
        localStorage.setItem(
          storageKey,
          nextOpen ? "open" : "closed"
        );
      } catch {
        // Ignore storage errors.
      }
    });
  });
}

initializeCollapsiblePropertySections();
resizeCanvas(960, 640);
updateCanvasBackground();
renderLayers();
setTool("select");
showRightPanel("properties");
syncColorTrigger("fill", fill.value);
syncColorTrigger("topFill", topFill.value);
syncColorTrigger("stroke", stroke.value);
syncColorTrigger("topStroke", topStroke.value);
syncColorTrigger("canvasBackground", canvasBackground.value);
updateGradientEditorVisuals();
updateAlignDistributeControls();
fillOpacityValue.textContent = `${fillOpacity.value}%`;
strokeOpacityValue.textContent = `${strokeOpacity.value}%`;
updateAdvancedStrokeLabels();
syncAppearanceNumericFields();
setStrokeProfileOnSelection(
  strokeProfile.value,
  { record: false }
);
updateSnapMenuChecks();
initializeApplicationTheme();
renderPatternSwatches();
updatePatternEditorVisuals();
initializeFreeDrawSmoothing();
initializeFreeDrawShapeDetection();
resetHistory();
updatePasteboardViewport(canvasWidth, canvasHeight);
updatePathfinderControls();
updatePathEditingControls();
initializeRulers();
renderGuides();
initializeDefaultShapeAppearance();

const restoredAutosave =
  restoreAutosaveSession();

if (!restoredAutosave) {
  initializeCanvasTabs();
  openNewDocumentModal({
    startup: true
  });
}

window.addEventListener(
  "beforeunload",
  () => {
    writeAutosaveNow();
  }
);

document.addEventListener(
  "visibilitychange",
  () => {
    if (
      document.visibilityState ===
      "hidden"
    ) {
      writeAutosaveNow();
    }
  }
);

window.addEventListener("resize", positionSelectionQuickMenu);

window.addEventListener("resize", closeCanvasContextMenu);

window.addEventListener("resize", closeCanvasTabContextMenu);


constraintValuePopup.addEventListener(
  "pointerdown",
  event => {
    event.stopPropagation();
  }
);
