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
        this.wjS = TickSystem_1.TickSystem.InvalidId;
        this.LjS = 0;
        this.PjS = !1;
        this.Z5M = -1n;
        this.bjS = void 0;
        this.DjS = void 0;
        this.AjS = 1e4;
        this.nyM = !0;
        this.syM = !1;
        this.$pt = void 0;
        this.$jm = i =>
        {};
        this.vK1 = i =>
        {
            i === DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackMatching && this.xjS()
        };
        this.kjS = (i, e, t) =>
        {
            0 === e && UE.KismetSystemLibrary.GetFrameCount() !== this.Z5M && this.GjS()
        };
        this.OjS = (i, e, t) =>
        {
            1 === e.TouchType && UE.KismetSystemLibrary.GetFrameCount() !== this.Z5M && this.GjS()
        };
        this.hfv = () =>
        {
            var i;
            this.ac === DangoBrawlDefine_1.EDangoBrawlFightState.Matching ? this.qjS() : DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfOverWeight() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(); this.FjS(i))
        };
        this.mXv = () =>
        {
            this.T1y()
        };
        this.NjS = () =>
        {
            this.Og()
        }
    }
    get VjS()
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
        void 0 !== i && (this.Wim = i; this.AjS = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(i.Id)?.StartFightDuringTime ?? this.AjS; this.Lio(); this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Default); this.Og(); this.T1y(); this.yWe())
    }
    OnBeforeDestroy()
    {
        this.HjS();
        this.jjS();
        this.jyr();
        this.Nmt()
    }
    ClickFight()
    {
        this.hfv()
    }
    IsFightBtnInteractive()
    {
        return this.nyM && !this.syM
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged; this.NjS)
    }
    Nmt()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.mXv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged; this.NjS)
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
    $jS()
    {
        this.Z5M = UE.KismetSystemLibrary.GetFrameCount(), ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.Ui左键点击; this.kjS), ControllerHolder_1.ControllerHolder.InputDistributeController.BindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.kjS), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.OjS)
    }
    HjS()
    {
        this.Z5M = -1n, ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.Ui左键点击; this.kjS), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindActionIgnoreLimit(InputMappingsDefine_1.actionMappings.UI键盘F手柄A; this.kjS), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.OjS)
    }
    GjS()
    {
        var i;
        this.ac !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching || (i = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.WjS(i)) || this.qjS()
    }
    qjS()
    {
        this.ac === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && (this.PjS = !0; this.jjS(); this.LjS = 0; this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Default); this.xjS(); this.bjS?.SetResult(void 0))
    }
    xjS()
    {
        var i = this.DjS;
        this.DjS = void 0, i?.SetResult(void 0)
    }
    WjS(i)
    {
        if (void 0 !== i)
        {
            var t = this.VjS?.GetRootComponent();
            if (void 0 !== t)
            {
                let e = i;
                for (let i = 0; void 0 !== e && i < 32; i++)
                {
                    if (e === t) return !0;
                    e = e.GetParentAsUIItem() ?? void 0
                }
            }
        }
        return !1
    }
    Owt(i)
    {
        var e = this.ac;
        this.ac = i, e !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching && i === DangoBrawlDefine_1.EDangoBrawlFightState.Matching ? (this.$jS(); this.DjS = new CustomPromise_1.CustomPromise; this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackMatching)) : e === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && i !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching && (this.HjS(); i === DangoBrawlDefine_1.EDangoBrawlFightState.Default) && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackReturn);
        this.lfv(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFightStateModify, i, e)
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
        var i, e, t, s, a;
        n = this.Wim.InstBase;
        void 0 !== n && void 0 !== (s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(n.e8n)) && (i = n.sz0; n = n.nz0; e = s.WinCount; t = s.AdditionRound; s = s.HpCount; a = e <= i && 0 < t; this.GetItem(8)?.SetUIActive(!a); this.GetItem(9)?.SetUIActive(a); this.GetText(5)?.SetText(a ? i - e + "/" + t : i + "/" + e); this.GetText(6)?.SetText(s - n + "/" + s), 0 <= this.hFg && this.hFg > n && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackHeartUp); this.WinCount = i; this.hFg = n)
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
        this.nyM = i;
        this.KjS()
    }
    KjS()
    {
        var i = this.nyM && !this.syM;
        this.GetSprite(7)?.SetUIActive(!i)
    }
    async QjS()
    {
        this.jjS();
        this.LjS = 0;
        this.PjS = !1;
        this.cfv(0);
        const e = new CustomPromise_1.CustomPromise;
        this.bjS = e;
        this.wjS = TickSystem_1.TickSystem.Add(i =>
        {
            this.XjS(i, e)
        }, "DangoBrawlMatchingProgress", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId, await e.Promise;
        this.bjS = void 0
    }
    jjS()
    {
        this.wjS !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.wjS); this.wjS = TickSystem_1.TickSystem.InvalidId)
    }
    T1y()
    {
        this.VjS?.SetSelfInteractive(!0);
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetViewCost() ?? 0;
        i = (this.Wim.FightersServerData.GetSelfFighter()?.Cost ?? 0) < i;
        this.VjS?.SetEnable(!i);
        this.syM = i;
        this.KjS()
    }
    XjS(i, e)
    {
        this.LjS += i;
        let t = this.LjS / this.AjS;
        1 <= t ? (t = 1; this.cfv(t); this.jjS(); e.SetResult(void 0)) : this.cfv(t)
    }
    async FjS(i)
    {
        var e;
        this.PjS = !1;
        this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Matching), void 0 !== this.DjS && await this.DjS.Promise;
        this.PjS || (await Promise.all([this.QjS(), i.LoadEntityResource()]); this.PjS) || (this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Enter); e = i.NeedTrashTalk ? DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState : DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState; i.GetBattleFsm()?.ChangeState(e); i.NeedTrashTalk = !1)
    }
}
exports.DangoBrawlBackpackFight = DangoBrawlBackpackFight;
//# sourceMappingURL=DangoBrawlBackpackFight.js.map
