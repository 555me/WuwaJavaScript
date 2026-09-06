"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomPanel = exports.PhantomExtension = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
TowerDefenceController_1 = require("../../../TowerDefence/TowerDefenceController");
TowerDefenceDefine_1 = require("../../../TowerDefence/TowerDefenceDefine");
class PhantomExtension
{
    constructor()
    {
        this.fqv = void 0;
        this.vqv = void 0;
        this.yqv = () =>
        {
            var e, i, t;
            void 0 !== this.vqv && void 0 !== this.fqv && (e = this.vqv.PlayerId; i = this.vqv.RoleCfgId; i = TowerDefenceController_1.TowerDefenseController.BuildTeamPhantomIconData(e, i); this.vqv.SetIcon(i, TowerDefenceController_1.TowerDefenseController.CheckIsSelf(e)); t = this.fqv.GetProvider().ResolveSafePlayerId(void 0); this.vqv.SetRedDotActive(t === e && void 0 === i))
        }
    }
    async OnAttach(e, i)
    {
        var t;
        TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() && (t = (this.fqv = e).GetRootItem(); e = e.GetPanelRoleItemOwner(), void 0 === t ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Formation", 110, `[PhantomExtension.OnAttach] RootItem missing position=${i}, skip`) : (this.vqv = new PhantomPanel(t), await this.vqv.CreateThenShowByActorAsync(e); this.vqv.SetRelativeUiActive(!0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TowerDefensePhantomChanged; this.yqv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TowerDefenseOnShowPhantomInFormation)))
    }
    OnDetach()
    {
        void 0 !== this.vqv && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TowerDefensePhantomChanged; this.yqv); this.vqv = void 0; this.fqv = void 0)
    }
    OnRefresh(e)
    {
        var i, t;
        void 0 !== this.vqv && void 0 !== this.fqv && (i = 0 < e.PlayerId ? e.PlayerId : void 0; i = this.fqv.GetProvider().ResolveSafePlayerId(i); e = e.ConfigId; this.vqv.PlayerId = i; this.vqv.RoleCfgId = e; e = TowerDefenceController_1.TowerDefenseController.BuildTeamPhantomIconData(i, e); this.vqv.SetIcon(e, TowerDefenceController_1.TowerDefenseController.CheckIsSelf(i)); t = this.fqv.GetProvider().ResolveSafePlayerId(void 0); this.vqv.SetRedDotActive(t === i && void 0 === e))
    }
    QueryGuideItem(e)
    {
        if (void 0 !== this.vqv && void 0 !== this.fqv && e[0]?.includes("FirstSelf") && !(e.length < 2))
        {
            var i = this.vqv.GetGuideUiItemAndUiItemForShowEx(e);
            if (void 0 !== i) return "G" === e[1] && void 0 !== (e = this.fqv.GetChooseButtonRoot()) && (i[1] = e), i
        }
    }
}
exports.PhantomExtension = PhantomExtension;
class PhantomPanel extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.PlayerId = TowerDefenceDefine_1.DEFAULT_ID;
        this.RoleCfgId = TowerDefenceDefine_1.DEFAULT_ID;
        this.mzt = void 0;
        this.nsa = void 0;
        this.ssa = void 0;
        this.xua = void 0;
        this.Pua = !1;
        this.eTt = () =>
        {
            TowerDefenceController_1.TowerDefenseController.TryOpenPhantomViewByPlayerIdAndRoleId(this.PlayerId; this.RoleCfgId)
        };
        this.mzt = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[19, UE.UIItem], [20, UE.UIButtonComponent], [21, UE.UIItem], [22, UE.UISprite], [23, UE.UISprite], [24, UE.UITexture]];
        this.BtnBindInfo = [[20;
this.eTt]]
    }
    OnBeforeDestroy()
    {
        this.PlayerId = TowerDefenceDefine_1.DEFAULT_ID;
        this.RoleCfgId = TowerDefenceDefine_1.DEFAULT_ID;
        this.nsa?.StopCurrentSequence();
        this.nsa = void 0;
        this.Pua = !1;
        this.ssa?.StopCurrentSequence();
        this.ssa = void 0;
        this.xua = void 0
    }
    OnStart()
    {
        this.nsa = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(19));
        this.ssa = new LevelSequencePlayer_1.LevelSequencePlayer(this.mzt)
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {
        var i = this.GetButton(20)?.GetRootComponent();
        if (void 0 !== i) return [i, i]
    }
    SetRedDotActive(e)
    {
        this.GetItem(21).SetUIActive(e)
    }
    SetIcon(e; i = !0)
    {
        var t = this.GetSprite(22);
        s = this.GetSprite(23);
        o = this.GetTexture(24);
        n = (this.GetButton(20).IsSelfInteractive = i, e !== this.xua);
        (this.xua = e) ? (t.SetUIActive(!1); s.SetUIActive(!1); o.SetUIActive(!0); this.SetTextureByPath(e; this.GetTexture(24)), n && (i || (this.nsa.StopCurrentSequence(); this.Pua = !1); this.ssa.PlayLevelSequenceByName("VisionIn"))) : (t.SetUIActive(i); s.SetUIActive(!i); o.SetUIActive(!1), i ? n && this.ssa.PlayLevelSequenceByName("VisionOut") : this.Pua || (this.Pua = !0; this.nsa.PlayLevelSequenceByName("Loop")))
    }
    SetRelativeUiActive(e)
    {
        this.GetItem(19).SetUIActive(e)
    }
}
exports.PhantomPanel = PhantomPanel;
//# sourceMappingURL=PhantomExtension.js.map
