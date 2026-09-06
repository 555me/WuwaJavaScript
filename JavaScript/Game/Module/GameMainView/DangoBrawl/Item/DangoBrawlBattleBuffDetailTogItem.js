"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffDetailTogItem = void 0;
const UE = require("ue");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class DangoBrawlBattleBuffDetailTogItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.OnClickType = void 0;
        this.PsM = 1;
        this.j3v = t =>
        {
            1 === t && this.OnClickType?.(this.PsM)
        };
        this.gke = () =>
        {
            var t = this.GetExtendToggle(0);
            return void 0 === t || 1 !== t.GetToggleState()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.j3v]]
    }
    OnStart()
    {
        var t = this.GetExtendToggle(0);
        t?.CanExecuteChange.Unbind(), t?.CanExecuteChange.Bind(this.gke)
    }
    Refresh(t, e, i)
    {
        t = 1 === (this.PsM = t) ? DangoBrawlDefine_1.EDangoBrawlTextKey.BuffNormal : DangoBrawlDefine_1.EDangoBrawlTextKey.DeBuffNormal;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t)
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    EUt(t, e)
    {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleStateForce(t, e)
    }
}
exports.DangoBrawlBattleBuffDetailTogItem = DangoBrawlBattleBuffDetailTogItem;
//# sourceMappingURL=DangoBrawlBattleBuffDetailTogItem.js.map
