"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackFight = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
TickSystem_1 = require("../../../../../../../Core/Tick/TickSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
class DangoBrawlBackpackFight extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.ac = DangoBrawlDefine_1.EDangoBrawlFightState.Default;
        this.WinCount = -1;
        this.hFg = -1;
        this.bnM = TickSystem_1.TickSystem.InvalidId;
        this.DnM = 0;
        this.AnM = !1;
        this.GaE = -1n;
        this.XmE = !1;
        this.UnM = void 0;
        this.BnM = void 0;
        this.xnM = 1e4;
        this.lxM = !0;
        this._xM = !1;
        this.$pt = void 0;
        this.$jm = i =>
        {};
        this.vK1 = i =>
        {
            i === DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackMatching && this.OnM()
        };
        this.pmE = (i, t) =>
        {
            i && UE.KismetSystemLibrary.GetFrameCount() !== this.GaE && this.FnM()
        };
        this.NnM = (i, t, e) =>
        {
            1 === t.TouchType && UE.KismetSystemLibrary.GetFrameCount() !== this.GaE && this.FnM()
        };
        this.hfv = () =>
        {
            var i;
            this.ac === DangoBrawlDefine_1.EDangoBrawlFightState.Matching ? this.VnM() : DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfOverWeight() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(); this.HnM(i))
        };
        this.mXv = () =>
        {
            this.T1y()
        };
        this.jnM = () =>
        {
            this.Og()
        }
    }
    get $nM()
    {
        return this.GetButton(0)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.UISprite], [8, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.hfv]]
    }
    OnStart()
    {
        var i = this.OpenParam;
        void 0 !== i && (this.Wim = i; this.xnM = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(i.Id)?.StartFightDuringTime ?? this.xnM; this.Lio(); this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Default); this.Og(); this.T1y(); this.yWe())
    }
    OnBeforeDestroy()
    {
        this.WnM();
        this.KnM();
        this.jyr();
        this.Nmt()
    }
    ClickFight()
    {
        this.hfv()
    }
    IsFightBtnInteractive()
    {
        return this.lxM && !this._xM
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged; this.jnM)
    }
    Nmt()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged; this.jnM)
    }
    Lio()
    {
        this.jyr();
        var i = this.GetRootItem();
        void 0 !== i && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(i); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    QnM()
    {
        this.XmE || (this.XmE = !0; this.GaE = UE.KismetSystemLibrary.GetFrameCount(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey; this.pmE), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.NnM))
    }
    WnM()
    {
        this.XmE && (this.XmE = !1; this.GaE = -1n, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey; this.pmE), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.NnM))
    }
    FnM()
    {
        var i;
        this.ac !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching || (i = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.XnM(i)) || this.VnM()
    }
    VnM()
    {
        this.ac === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && (this.AnM = !0; this.KnM(); this.DnM = 0; this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Default); this.OnM(); this.UnM?.SetResult(void 0))
    }
    OnM()
    {
        var i = this.BnM;
        this.BnM = void 0, i?.SetResult(void 0)
    }
    XnM(i)
    {
        if (void 0 !== i)
        {
            var e = this.$nM?.GetRootComponent();
            if (void 0 !== e)
            {
                let t = i;
                for (let i = 0; void 0 !== t && i < 32; i++)
                {
                    if (t === e) return !0;
                    t = t.GetParentAsUIItem() ?? void 0
                }
            }
        }
        return !1
    }
    Owt(i)
    {
        var t = this.ac;
        this.ac = i, t !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching && i === DangoBrawlDefine_1.EDangoBrawlFightState.Matching ? (this.QnM(); this.BnM = new CustomPromise_1.CustomPromise; this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackMatching)) : t === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && i !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching && (this.WnM(); i === DangoBrawlDefine_1.EDangoBrawlFightState.Default) && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackReturn);
        this.lfv(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFightStateModify, i, t)
    }
    lfv()
    {
        switch (this.GetItem(1).SetUIActive(!1); this.GetItem(2).SetUIActive(!1); this.ac)
        {
            case DangoBrawlDefine_1.EDangoBrawlFightState.Default:
                this._fv();
                break;
            case DangoBrawlDefine_1.EDangoBrawlFightState.Matching:
                this.ufv()
        }
    }
    _fv()
    {
        this.GetItem(1).SetUIActive(!0)
    }
    ufv()
    {
        this.GetItem(2).SetUIActive(!0);
        this.cfv(0)
    }
    Og()
    {
        var i, t, e, s, a;
        n = this.Wim.InstBase;
        void 0 !== n && void 0 !== (s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(n.e8n)) && (i = n.sz0; n = n.nz0; t = s.WinCount; e = s.AdditionRound; s = s.HpCount; a = t <= i && 0 < e; this.GetItem(8)?.SetUIActive(!a); this.GetItem(9)?.SetUIActive(a); this.GetText(5)?.SetText(a ? i - t + "/" + e : i + "/" + t); this.GetText(6)?.SetText(s - n + "/" + s), 0 <= this.hFg && this.hFg > n && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackHeartUp); this.WinCount = i; this.hFg = n)
    }
    cfv(i)
    {
        i = .166 + (.834 - .166) * i;
        this.GetSprite(3).SetFillAmount(i);
        i = 360 * (1 - i);
        this.GetItem(4)?.SetUIRelativeRotation(new UE.Rotator(0, i, 0))
    }
    SetFightBtnInteractive(i)
    {
        this.lxM = i;
        this.YnM()
    }
    YnM()
    {
        var i = this.lxM && !this._xM;
        this.GetSprite(7)?.SetUIActive(!i)
    }
    async znM()
    {
        this.KnM();
        this.DnM = 0;
        this.AnM = !1;
        this.cfv(0);
        const t = new CustomPromise_1.CustomPromise;
        this.UnM = t;
        this.bnM = TickSystem_1.TickSystem.Add(i =>
        {
            this.JnM(i, t)
        }, "DangoBrawlMatchingProgress", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId, await t.Promise;
        this.UnM = void 0
    }
    KnM()
    {
        this.bnM !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.bnM); this.bnM = TickSystem_1.TickSystem.InvalidId)
    }
    T1y()
    {
        this.$nM?.SetSelfInteractive(!0);
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetViewCost() ?? 0;
        i = (this.Wim.FightersServerData.GetSelfFighter()?.Cost ?? 0) < i;
        this.$nM?.SetEnable(!i);
        this._xM = i;
        this.YnM()
    }
    JnM(i, t)
    {
        this.DnM += i;
        let e = this.DnM / this.xnM;
        1 <= e ? (e = 1; this.cfv(e); this.KnM(); t.SetResult(void 0)) : this.cfv(e)
    }
    async HnM(i)
    {
        var t;
        this.AnM = !1;
        this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Matching), void 0 !== this.BnM && await this.BnM.Promise;
        this.AnM || (await Promise.all([this.znM(), i.LoadEntityResource()]); this.AnM) || (this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Enter); t = i.NeedTrashTalk ? DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState : DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState; i.GetBattleFsm()?.ChangeState(t); i.NeedTrashTalk = !1)
    }
}
exports.DangoBrawlBackpackFight = DangoBrawlBackpackFight;
//# sourceMappingURL=DangoBrawlBackpackFight.js.map
