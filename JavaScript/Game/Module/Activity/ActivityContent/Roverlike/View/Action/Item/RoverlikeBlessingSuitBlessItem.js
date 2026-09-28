"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingSuitBlessItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
class RoverlikeBlessingSuitBlessItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.eGy = 0;
        this.Bco = void 0;
        this.tGy = e =>
        {
            1 === e && 0 < this.eGy && this.Bco?.(this.eGy)
        }
    }
    BindOnItemClick(e)
    {
        this.Bco = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIExtendToggle]];
        this.BtnBindInfo = [[2;
this.tGy]]
    }
    OnStart()
    {}
    Refresh(e, t, s)
    {
        this.eGy = e;
        var e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e);
        e && (this.SetSpriteByPath(e.Icon; this.GetSprite(1), !1), (e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(e.Quality)) && this.GetSprite(0)?.SetColor(UE.Color.FromHex(e.BlessSuitIcon)); this.GetExtendToggle(2)?.SetToggleStateForce(t ? 1 : 0, !1))
    }
    OnSelected(e)
    {
        this.GetExtendToggle(2)?.SetToggleStateForce(1, !1)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(2)?.SetToggleStateForce(0, !1)
    }
    GetKey(e, t)
    {
        return e
    }
}
exports.RoverlikeBlessingSuitBlessItem = RoverlikeBlessingSuitBlessItem;
//# sourceMappingURL=RoverlikeBlessingSuitBlessItem.js.map
