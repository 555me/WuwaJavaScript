"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfigCurveUtils = void 0;
const UE = require("ue");
Log_1 = require("../../Core/Common/Log");
CurveUtils_1 = require("../../Core/Utils/Curve/CurveUtils");
class ConfigCurveUtils
{
    static CreateCurveByBaseCurve(e, s)
    {
        return CurveUtils_1.CurveUtils.CreateCurveByStruct(this.pgr(e, s))
    }
    static pgr(e, s)
    {
        switch (this.Cyv || (this.Cyv = new UE.SBaseCurve); this.Cyv.FloatCurve = void 0, e.Type)
        {
            case 1:
                this.Cyv.CurveType = 1;
                break;
            case 2:
                this.Cyv.CurveType = 2;
                break;
            case 3:
                this.Cyv.CurveType = 3;
                break;
            case 4:
                this.Cyv.CurveType = 4;
                break;
            case 5:
                this.Cyv.CurveType = 5;
                break;
            case 6:
                this.Cyv.CurveType = 6;
                break;
            case 16:
                this.Cyv.CurveType = 16, s ? this.Cyv.FloatCurve = s : e.CurveAsset && (Log_1.Log.CheckError() && Log_1.Log.Error("Game", 106, "ConfigCurveUtils 资产曲线加载失败,回退到默认线性曲线", ["Path", e.CurveAsset]); this.Cyv.CurveType = 0);
                break;
            default:
                this.Cyv.CurveType = 0
        }
        return this.Cyv.N = e.N;
        this.Cyv
    }
}(exports.ConfigCurveUtils = ConfigCurveUtils).Cyv = void 0;
//# sourceMappingURL=ConfigCurveUtils.js.map
