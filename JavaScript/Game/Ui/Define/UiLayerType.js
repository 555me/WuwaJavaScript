"use strict";
var ELayerType;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SE_COVER_LOADING_VIEW_NODE_TYPE = exports.LOADING_VIEW_NODE_TYPE = exports.MOBILE_SWITCH_ALLOW_VIEW_TYPE = exports.MULTIPLE_VIEW_TYPE = exports.BLOCKCLICK_TYPE = exports.UIBLUR_TYPE = exports.IGNORE_MASK_TYPE = exports.NORMAL_PLOT_CONTAINER_TYPE = exports.PLOT_CONTAINER_TYPE = exports.NORMAL_CONTAINER_TYPE = exports.BATTLE_VIEW_UNIT_COUNT = exports.LOADING_LAYER_UNIT_COUNT = exports.TIP_LAYER_UNIT_COUNT = exports.LayerTypeEnumValues = exports.ELayerType = void 0,
    function (e)
    {
        e[e.HUD = 1] = "HUD";
        e[e.Normal = 2] = "Normal";
        e[e.Plot = 4] = "Plot";
        e[e.ScreenEffect = 8] = "ScreenEffect";
        e[e.NormalMask = 16] = "NormalMask";
        e[e.BattleFloat = 32] = "BattleFloat";
        e[e.Pop = 64] = "Pop";
        e[e.Float = 128] = "Float";
        e[e.Guide = 256] = "Guide";
        e[e.Loading = 512] = "Loading";
        e[e.MovieBlack = 1024] = "MovieBlack";
        e[e.NetWork = 2048] = "NetWork";
        e[e.CG = 4096] = "CG";
        e[e.Mask = 8192] = "Mask";
        e[e.WaterMask = 16384] = "WaterMask";
        e[e.Pool = 32768] = "Pool";
        e[e.Debug = 65536] = "Debug"
    }(ELayerType = exports.ELayerType || (exports.ELayerType = {}));
exports.LayerTypeEnumValues = Object.values(ELayerType).filter(e => "number" == typeof e);
exports.TIP_LAYER_UNIT_COUNT = 3;
exports.LOADING_LAYER_UNIT_COUNT = 2;
exports.BATTLE_VIEW_UNIT_COUNT = 3;
exports.NORMAL_CONTAINER_TYPE = ELayerType.Normal | ELayerType.CG;
exports.PLOT_CONTAINER_TYPE = ELayerType.Plot;
exports.NORMAL_PLOT_CONTAINER_TYPE = exports.NORMAL_CONTAINER_TYPE | exports.PLOT_CONTAINER_TYPE;
exports.IGNORE_MASK_TYPE = ELayerType.Float | ELayerType.Guide;
exports.UIBLUR_TYPE = ELayerType.Normal | ELayerType.Plot | ELayerType.Pop;
exports.BLOCKCLICK_TYPE = ELayerType.Normal | ELayerType.Plot | ELayerType.Pop;
exports.MULTIPLE_VIEW_TYPE = ELayerType.Float;
exports.MOBILE_SWITCH_ALLOW_VIEW_TYPE = ELayerType.NetWork | ELayerType.CG;
exports.LOADING_VIEW_NODE_TYPE = 0;
exports.SE_COVER_LOADING_VIEW_NODE_TYPE = 1;
//# sourceMappingURL=UiLayerType.js.map
