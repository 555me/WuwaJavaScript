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
        this.Ah0 = void 0;
        this.Ue0 = void 0;
        this.De0 = [];
        this.NOe = 0;
        this.xe0 = () => new RoguelikeBossChallengePagePointItem;
        this.Be0 = () =>
        {

            this.De0.length <= 1 || (this.NOe = (this.NOe - 1 + this.De0.length) % this.De0.length; this.Ue0?.SelectGridProxy(this.NOe, !0); this.Dst(); this.Ah0?.(0))
        };
        this.ke0 = () =>
        {

            this.De0.length <= 1 || (this.NOe = (this.NOe + 1) % this.De0.length; this.Ue0?.SelectGridProxy(this.NOe, !0); this.Dst(); this.Ah0?.(1))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIButtonComponent], [2, UE.UIText], [3, UE.UIHorizontalLayout], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Be0], [1;
this.ke0]]
    }
    OnStart()
    {

        this.Ue0 = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(3); this.xe0)
    }
    OnBeforeDestroy()
    {

        this.Ah0 = void 0;
        this.Ue0 = void 0;
        this.De0 = []
    }
    SetOnBossChangedCallback(t)
    {

        this.Ah0 = t
    }
    RefreshBossList(t)
    {

        this.De0 = t;
        this.NOe = 0;
        this.qe0();
        this.Ge0();
        this.Dst()
    }
    SetSelectedIndex(t)
    {

        t < 0 || t >= this.De0.length || (this.NOe = t; this.qe0(); this.Ue0?.SelectGridProxy(this.NOe, !0); this.Dst())
    }
    GetCurrentIndex()
    {

        return this.NOe
    }
    GetCurrentBossId()
    {

        return this.De0[this.NOe] ?? 0
    }
    qe0()
    {

        var t = 1 < this.De0.length;
        this.GetButton(0).RootUIComp.SetUIActive(t);
        this.GetButton(1).RootUIComp.SetUIActive(t)
    }
    Dst()
    {

        var t = this.De0[this.NOe];
        void 0 !== t && (t = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(t)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name)
    }
    Ge0()
    {

        var t = 1 < this.De0.length;
        this.GetHorizontalLayout(3).RootUIComp.SetUIActive(t), t && (t = this.De0.map((t, i) => i === this.NOe); this.Ue0?.RefreshByData(t, () =>
        {

            this.Ue0?.SelectGridProxy(this.NOe, !0)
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
