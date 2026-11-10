"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerDefenseSettleRecordPanel = exports.TowerDefenseSettleView = void 0;
const UE = require("ue");
TowerDefenceInstanceById_1 = require("../../../../Core/Define/ConfigQuery/TowerDefenceInstanceById");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../Ui/UiManager");
FriendController_1 = require("../../Friend/FriendController");
ItemRewardController_1 = require("../../ItemReward/ItemRewardController");
LguiUtil_1 = require("../../Util/LguiUtil");
TowerDefenceController_1 = require("../TowerDefenceController");
TowerDefenceDefine_1 = require("../TowerDefenceDefine");
SUCCESS_OUTLINE_COLOR = "C48B29FF";
SUCCESS_TEXT_COLOR = "f2efd5";
class TowerDefenseSettleView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lSy = new Map;
        this._Sy = void 0;
        this.Yra = () =>
        {
            var e = ItemRewardController_1.ItemRewardController.BuildExploreFriendIdList();
            FriendController_1.FriendController.CheckHasAnyApplied(e) && !UiManager_1.UiManager.IsViewOpen("FriendApplyView") && UiManager_1.UiManager.OpenView("FriendApplyView", e)
        };
        this.dbf = () =>
        {
            TowerDefenceController_1.TowerDefenseController.RequestChallengeQuit()
        };
        this.s3v = () =>
        {
            TowerDefenceController_1.TowerDefenseController.HandleSettleViewRestart()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[1, UE.UIText], [2, UE.UITexture], [4, UE.UIItem], [5, UE.UIItem], [20, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.FriendApplyReceived; this.Yra)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.FriendApplyReceived; this.Yra)
    }
    async OnBeforeStartAsync()
    {
        await Promise.all([this.uSy();
this.cSy()]);
        this.mGe();
        this.D6v();
        this.dSy()
    }
    OnBeforeShow()
    {
        this.UiViewSequence.StartSequenceName = this.mSy()?.KRs ? "Success" : "Fail"
    }
    OnAfterShow()
    {
        this.Yra()
    }
    OnBeforeDestroy()
    {
        UiManager_1.UiManager.IsViewOpen("FriendApplyView") && UiManager_1.UiManager.CloseView("FriendApplyView")
    }
    mSy()
    {
        return this.OpenParam
    }
    async uSy()
    {
        this.GetItem(5)?.SetUIActive(!1);
        var e = [this.gSy(0; this.dbf);
this.gSy(1; this.s3v)];
        await Promise.all(e);
        this.lSy.get(0).SetBtnTextById(TowerDefenceDefine_1.SETTLE_TEXT_EXIT_BTN);
        this.lSy.get(1)?.SetBtnTextById(TowerDefenceDefine_1.SETTLE_TEXT_RESTART_BTN)
    }
    async gSy(e, t)
    {
        var i = this.GetItem(5);
        r = this.GetItem(4);
        i = LguiUtil_1.LguiUtil.DuplicateActor(i.GetOwner(), r);
        r = new TowerDefenseSettleButton;
        this.lSy.set(e, r), await r.InitializeAsync(i, t);
        r.SetActive(!0)
    }
    async cSy()
    {
        var e = this.GetItem(20);
        this._Sy = new TowerDefenseSettleRecordPanel, await this._Sy.CreateThenShowByResourceIdAsync("Uiitem_ResultRecord", e)
    }
    mGe()
    {
        var e;
        t = this.mSy();
        i = this.GetText(1);
        t ? (e = t.KRs ? TowerDefenceDefine_1.SETTLE_TEXT_TITLE_WIN : TowerDefenceDefine_1.SETTLE_TEXT_TITLE_LOSE, LguiUtil_1.LguiUtil.SetLocalTextNew(i, e), t.KRs && this.fSy(i)) : i.SetText("")
    }
    fSy(e)
    {
        var t = e.GetOwner().GetComponentByClass(UE.UIEffectOutline.StaticClass());
        e.outlineColor = UE.Color.FromHex(SUCCESS_OUTLINE_COLOR);
        this.GetTexture(2).SetColor(UE.Color.FromHex("8C754D7F"));
        t.SetOutlineColor(UE.Color.FromHex(SUCCESS_OUTLINE_COLOR));
        e.SetColor(UE.Color.FromHex(SUCCESS_TEXT_COLOR))
    }
    D6v()
    {
        var e, t;
        i = this.mSy();
        i && this._Sy && (e = TowerDefenceInstanceById_1.configTowerDefenceInstanceById.GetConfig(i.r6n)?.IsDifficult ?? !1, !i.KRs && e ? this._Sy.SetTitleOnly(TowerDefenceDefine_1.SETTLE_TEXT_RECORD_TITLE_CHALLENGE_LOSE) : (this._Sy.SetTitleById(e ? TowerDefenceDefine_1.SETTLE_TEXT_RECORD_TITLE_CHALLENGE : TowerDefenceDefine_1.SETTLE_TEXT_RECORD_TITLE_NORMAL), i.KRs && e ? (t = 0 !== i.Qxs && i.JM_ > i.Qxs; this._Sy.SetRecord(TimeUtil_1.TimeUtil.GetTimeString(i.Qxs), t)) : i.KRs && !e ? (t = i.SMs > i.tBs && 0 !== i.SMs; this._Sy.SetRecordRolling(i.SMs, t)) : this._Sy.SetRecordRolling(i.SMs, !1)))
    }
    dSy()
    {
        var e = this.mSy();
        t = this.lSy.get(1);
        e && t && (TowerDefenceInstanceById_1.configTowerDefenceInstanceById.GetConfig(e.r6n)?.IsDifficult ?? !1 ? t.SetFloatText(TowerDefenceDefine_1.SETTLE_TEXT_HIGHEST_TIME, TimeUtil_1.TimeUtil.GetTimeString(e.JM_)) : t.SetFloatText(TowerDefenceDefine_1.SETTLE_TEXT_HIGHEST_SCORE, e.tBs.toString()))
    }
}
exports.TowerDefenseSettleView = TowerDefenseSettleView;
class TowerDefenseSettleRecordPanel extends UiPanelBase_1.UiPanelBase
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText], [2, UE.UIItem]]
    }
    SetTitleById(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
    SetTitleOnly(e)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e);
        this.GetText(1).SetUIActive(!1);
        this.GetItem(2).SetUIActive(!1)
    }
    SetRecord(e, t)
    {
        this.GetText(1).SetText(e);
        this.GetItem(2).SetUIActive(t)
    }
    SetRecordRolling(e, t)
    {
        this.GetText(1).SetText(e.toString());
        this.GetItem(2).SetUIActive(t)
    }
}
exports.TowerDefenseSettleRecordPanel = TowerDefenseSettleRecordPanel;
class TowerDefenseSettleButton extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.RFe = void 0;
        this.UFe = () =>
        {
            this.RFe?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIButtonComponent]];
        this.BtnBindInfo = [[3;
this.UFe]]
    }
    async InitializeAsync(e, t)
    {
        this.RFe = t, await this.CreateByActorAsync(e);
        this.GetText(0).SetText("");
        this.GetText(2).SetText("")
    }
    SetBtnTextById(e, ...t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e, t)
    }
    SetFloatText(e, ...t)
    {
        this.GetText(2).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e, t)
    }
}
//# sourceMappingURL=TowerDefenseSettleView.js.map
