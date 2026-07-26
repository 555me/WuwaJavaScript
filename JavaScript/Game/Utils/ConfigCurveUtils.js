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
        switch (this.Zgv || (this.Zgv = new UE.SBaseCurve); this.Zgv.FloatCurve = void 0, e.Type)
        {
            case 1:
                this.Zgv.CurveType = 1;
                break;
            case 2:
                this.Zgv.CurveType = 2;
                break;
            case 3:
                this.Zgv.CurveType = 3;
                break;
            case 4:
                this.Zgv.CurveType = 4;
                break;
            case 5:
                this.Zgv.CurveType = 5;
                break;
            case 6:
                this.Zgv.CurveType = 6;
                break;
            case 16:
                this.Zgv.CurveType = 16, s ? this.Zgv.FloatCurve = s : e.CurveAsset && (Log_1.Log.CheckError() && Log_1.Log.Error("Game", 105, "ConfigCurveUtils 资产曲线加载失败,回退到默认线性曲线", ["Path", e.CurveAsset]); this.Zgv.CurveType = 0);
                break;
            default:
                this.Zgv.CurveType = 0
        }
        return this.Zgv.N = e.N;
        this.Zgv
    }
}(exports.ConfigCurveUtils = ConfigCurveUtils).Zgv = void 0;
//# sourceMappingURL=ConfigCurveUtils.js.map
