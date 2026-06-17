"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalPlayerTitleComponent = void 0;
const UE = require("ue"),
    PlayerTitleById_1 = require("../../../../Core/Define/ConfigQuery/PlayerTitleById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    PersonalController_1 = require("../Controller/PersonalController"),
    PersonalPlayerTitleItem_1 = require("./PersonalPlayerTitleItem"),
    PersonalPlayerTitleMiniPreView_1 = require("./PersonalPlayerTitleMiniPreView");
class PersonalPlayerTitleComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.Jac = void 0, this.p5i = void 0, this.ZKd = void 0, this
            .P7e = void 0, this.eXd = -1, this.Zac = () => {
                this.RefreshScrollView(), this.RefreshConfirmBtnState()
            }, this.ehc = () => {
                var e = new PersonalPlayerTitleItem_1.PersonalPlayerTitleItem;
                return e.SetToggleCallBack(this.thc), e
            }, this.thc = (e, i) => {
                this.Jac = i, this.RefreshPlayerTitleInfo(), this.xqe.SelectGridProxy(e)
            }, this.OnClickConfirm = () => {
                if (!this.Jac.IsExpired()) {
                    let e = this.Jac.PlayerTitleId;
                    this.p5i.CurPlayerTitleId === e && (e = 0), PersonalController_1.PersonalController
                        .SendChangePlayerTitleRequest(e)
                }
            }, this.yVd = () => {
                ControllerHolder_1.ControllerHolder.ItemController.OpenTitleTipsByItemId(this.Jac.PlayerTitleId)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIText]
        ], this.BtnBindInfo = [
            [10, this.yVd]
        ]
    }
    async OnBeforeStartAsync() {
        this.ZKd = new PersonalPlayerTitleMiniPreView_1.PersonalPlayerTitleMiniPreView, await this.ZKd
            .CreateThenShowByActorAsync(this.GetItem(9)
                .GetOwner()), this.xqe = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0),
                this.GetItem(1)
                .GetOwner(), this.ehc, !0), this.AddEventListener()
    }
    async OnBeforeShowAsyncImplement() {
        var e = this.fwd(),
            i = (await this.xqe.RefreshByDataAsync(e), this.p5i.CurPlayerTitleId ?? 0),
            i = ModelManager_1.ModelManager.PersonalModel.GetPlayerTitleData(i);
        i && i.IsExpired() && PersonalController_1.PersonalController.SendChangePlayerTitleRequest(0);
        this.Jac = e[0], this.xqe.SelectGridProxy(0), this.xqe.ScrollToGridIndex(0), this.eXd = this.p5i
            .CurPlayerTitleId, this.RefreshPlayerTitleInfo()
    }
    OnBeforeDestroy() {
        this.RemoveEventListener()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerTitleChange, this.Zac)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerTitleChange, this.Zac)
    }
    SetPersonalInfoData(e) {
        this.p5i = e
    }
    SetRefreshConfirmBtn(e) {
        this.P7e = e
    }
    RefreshPlayerTitleInfo() {
        var e, i, t, s;
        this.GetItem(7)
            ?.SetActive(void 0 !== this.Jac), this.Jac && (i = PlayerTitleById_1.configPlayerTitleById
                .GetConfig(this.Jac.PlayerTitleId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i
                    .TitleName), e = this.GetText(3), this.Jac.IsEffective() ? (e.SetUIActive(!0), s = i.Id, t =
                    ModelManager_1.ModelManager.PersonalModel.GetPlayerTitleStarLevel(s), s = ModelManager_1
                    .ModelManager.PersonalModel.GetPlayerTitleInfoString(s, t, !0), e.SetText(s)) : e
                .SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.Description), i
                .IsShowProgress ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), i.ItemAccess, this.Jac
                    .CurProgress, this.Jac.TargetProgress) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    5), i.ItemAccess), t = this.Jac.UnlockTime, s = this.GetItem(8), t && !this.Jac
            .IsExpired() ? (s.SetUIActive(!0), this.GetText(6)
                    .SetText(TimeUtil_1.TimeUtil.DateFormat4String(t / 1e3))) : s.SetUIActive(!1), e = this.Jac
                .IsTimeLimitTitle(), (i = this.GetText(11)) && (i.SetUIActive(e && !this.Jac.IsExpired()), e) &&
                !this.Jac.IsExpired() && (t = this.Jac.EndTime - TimeUtil_1.TimeUtil.GetServerTime(), s =
                    TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(t)
                    .CountDownText ?? "", LguiUtil_1.LguiUtil.SetLocalTextNew(i, "LimitTimeTitle", s)), this
                .RefreshConfirmBtnState(), this.ZKd.RefreshView(this.Jac))
    }
    RefreshScrollView() {
        var e = this.fwd();
        this.xqe.RefreshByData(e);
        let i = 0;
        i = (i = -1 !== this.eXd && this.p5i.CurPlayerTitleId <= 0 ? e.findIndex(e => e.PlayerTitleId === this
                .eXd) : i) < 0 ? 0 : i, this.xqe.SelectGridProxy(i), this.xqe.ScrollToGridIndex(i), this.eXd =
            this.p5i.CurPlayerTitleId, ControllerHolder_1.ControllerHolder.UiNavigationNewController
            .SetNavigationFocusForView(this.xqe.GetGrid(i), !0)
    }
    RefreshConfirmBtnState() {
        var e = this.p5i.CurPlayerTitleId;
        this.P7e && this.P7e(this.Jac.IsEffective(), e === this.Jac.PlayerTitleId)
    }
    fwd() {
        var i = [...ModelManager_1.ModelManager.PersonalModel.GetPlayerTitleList()],
            t = i.findIndex(e => e.PlayerTitleId === this.p5i.CurPlayerTitleId);
        if (!(t <= 0 || i.length <= t)) {
            var e = i[t];
            if (!e.IsExpired()) {
                e = i[t];
                for (let e = t; 0 < e; e--) i[e] = i[e - 1];
                i[0] = e
            }
        }
        return i
    }
}
exports.PersonalPlayerTitleComponent = PersonalPlayerTitleComponent;
//# sourceMappingURL=PersonalPlayerTitleComponent.js.map
