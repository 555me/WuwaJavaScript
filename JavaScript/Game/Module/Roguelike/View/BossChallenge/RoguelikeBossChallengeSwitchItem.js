"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoguelikeBossChallengeSwitchItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
class RoguelikeBossChallengeSwitchItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.I80 = void 0;
        this.Of0 = void 0;
        this.Ff0 = [];
        this.NOe = 0;
        this.Nf0 = () => new RoguelikeBossChallengePagePointItem;
        this.Vf0 = () =>
        {
            this.Ff0.length <= 1 || (this.NOe = (this.NOe - 1 + this.Ff0.length) % this.Ff0.length; this.Of0?.SelectGridProxy(this.NOe, !0); this.Dst(); this.I80?.(0))
        };
        this.Hf0 = () =>
        {
            this.Ff0.length <= 1 || (this.NOe = (this.NOe + 1) % this.Ff0.length; this.Of0?.SelectGridProxy(this.NOe, !0); this.Dst(); this.I80?.(1))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Vf0], [1;
this.Hf0]]
    }
    OnStart()
    {
        this.Of0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.Nf0)
    }
    OnBeforeDestroy()
    {
        this.I80 = void 0;
        this.Of0 = void 0;
        this.Ff0 = []
    }
    SetOnBossChangedCallback(t)
    {
        this.I80 = t
    }
    RefreshBossList(t)
    {
        this.Ff0 = t;
        this.NOe = 0;
        this.jf0();
        this.$f0();
        this.Dst()
    }
    SetSelectedIndex(t)
    {
        t < 0 || t >= this.Ff0.length || (this.NOe = t; this.jf0(); this.Of0?.SelectGridProxy(this.NOe, !0); this.Dst())
    }
    GetCurrentIndex()
    {
        return this.NOe
    }
    GetCurrentBossId()
    {
        return this.Ff0[this.NOe] ?? 0
    }
    jf0()
    {
        var t = 1 < this.Ff0.length;
        this.GetButton(0).RootUIComp.SetUIActive(t);
        this.GetButton(1).RootUIComp.SetUIActive(t)
    }
    Dst()
    {
        var t = this.Ff0[this.NOe];
        void 0 !== t && (t = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(t)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name)
    }
    $f0()
    {
        var t = 1 < this.Ff0.length;
        this.GetHorizontalLayout(3).RootUIComp.SetUIActive(t), t && (t = this.Ff0.map((t, i) => i === this.NOe); this.Of0?.RefreshByData(t, () =>
        {
            this.Of0?.SelectGridProxy(this.NOe, !0)
        }))
    }
}
exports.RoguelikeBossChallengeSwitchItem = RoguelikeBossChallengeSwitchItem;
class RoguelikeBossChallengePagePointItem extends GridProxyAbstract_1.GridProxyAbstract
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    Refresh()
    {
        this.OnDeselected()
    }
    OnSelected()
    {
        this.GetItem(0).SetUIActive(!0)
    }
    OnDeselected()
    {
        this.GetItem(0).SetUIActive(!1)
    }
}
//# sourceMappingURL=RoguelikeBossChallengeSwitchItem.js.map
