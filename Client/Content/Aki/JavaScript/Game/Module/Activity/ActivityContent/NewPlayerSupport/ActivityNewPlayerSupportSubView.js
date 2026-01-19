"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportEntranceItem = exports.ActivityNewPlayerSupportSubView = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../View/SubView/ActivitySubViewBase"),
    ActivityNewPlayerSupportTaskItem_1 = require("./ActivityNewPlayerSupportTaskItem");
class ActivityNewPlayerSupportSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.mDf = void 0, this.dNe = !1, this.Ftl = "", this.Q2f = "", this.qoh = void 0, this.q5f = void 0, this.O5f = void 0, this.G5f = void 0, this.fDf = () => {
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController?.OpenTrialRoleView()
        }, this.I_1 = () => new ActivityNewPlayerSupportTaskItem_1.ActivityNewPlayerSupportTaskItem, this.Ocf = () => {
            this.gDf()
        }, this.CDf = () => {
            this.pDf()
        }, this.F5f = () => {
            UiManager_1.UiManager.OpenView("ActivityRegressMainView", {
                SubView: 3,
                OpenType: 1
            })
        }, this.N5f = () => {
            UiManager_1.UiManager.OpenView("ActivityRegressMainView", {
                SubView: 1,
                OpenType: 1
            })
        }, this.V5f = () => {
            UiManager_1.UiManager.OpenView("ActivityRegressMainView", {
                SubView: 4,
                OpenType: 1
            })
        }
    }
    OnSetData() {
        this.CNe = this.ActivityBaseData
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.fDf]
        ]
    }
    async OnBeforeStartAsync() {
        this.O5f = new ActivityNewPlayerSupportEntranceItem, this.O5f.SetEntranceFunc(this.F5f), await this.O5f.CreateThenShowByActorAsync(this.GetItem(6).GetOwner()), this.O5f.BindRedDot("RedDotNewPlayerSupportAdventure"), this.q5f = new ActivityNewPlayerSupportEntranceItem, this.q5f.SetEntranceFunc(this.N5f), await this.q5f.CreateThenShowByActorAsync(this.GetItem(7).GetOwner()), this.G5f = new ActivityNewPlayerSupportEntranceItem, this.G5f.SetEntranceFunc(this.V5f), await this.G5f.CreateThenShowByActorAsync(this.GetItem(8).GetOwner())
    }
    OnStart() {
        this.Ftl = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("ActivityRemainingTime"), this.Q2f = CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleChosenDesc"), this.qoh = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9), this.I_1), this.mDf = this.GetText(1), this.dNe = 0 !== this.CNe.EndShowTime, this.mDf.SetUIActive(this.dNe), this.GetText(0).SetText(this.CNe.GetTitle()), this.GetText(2).SetText(this.CNe.GetDesc()), RedDotController_1.RedDotController.BindRedDot("RedDotNewPlayerSupportTrialRoleEntrance", this.GetItem(12))
    }
    OnBeforeDestroy() {
        RedDotController_1.RedDotController.UnBindGivenUi("RedDotNewPlayerSupportTrialRoleEntrance", this.GetItem(12))
    }
    OnBeforeShow() {
        this.pDf(), this.gDf(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityNewPlayerSupportEntranceRedDotUpdate)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityNewPlayerSupportTaskUpdate, this.Ocf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityNewPlayerSupportCurTrialRoleChange, this.CDf)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityNewPlayerSupportTaskUpdate, this.Ocf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityNewPlayerSupportCurTrialRoleChange, this.CDf)
    }
    OnRefreshView() {
        this.pDf(), this.gDf(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityNewPlayerSupportEntranceRedDotUpdate)
    }
    pNe(e) {
        this.dNe !== e && (this.dNe = e, this.mDf.SetUIActive(e))
    }
    fNe() {
        var [e, t] = this.K2f();
        this.pNe(e), e && this.mDf.SetText(t)
    }
    K2f() {
        return this.CNe.CheckIfInShowTime() ? [!0, ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(this.CNe.EndShowTime, this.Ftl)] : [!1, ""]
    }
    OnTimer(e) {
        this.fNe()
    }
    pDf() {
        var e = this.CNe.CurUseTrialRoleData,
            t = void 0 !== e;
        const i = this.GetTexture(4);
        i.SetUIActive(t);
        var r = this.GetText(11),
            s = (r.SetUIActive(t), this.GetText(13)),
            n = (s.SetUIActive(!t), this.GetItem(14)),
            a = this.GetItem(15);
        t ? (e = (t = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetRoleConfigByTrialRoleId(e.TrialRoleId)).FormationRoleCard, this.SetTextureByPath(e, i, void 0, () => {
            i.SetSizeFromTexture()
        }), e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? "", t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(this.Q2f) ?? "", r.SetText(e + ` <color=#e6efff><size=-6>${t}</size></color>`), LguiUtil_1.LguiUtil.SetLocalTextNew(s, this.Q2f), n.SetUIActive(!1), a.SetUIActive(!1)) : (r = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), n.SetUIActive(1 === r), a.SetUIActive(0 === r), LguiUtil_1.LguiUtil.SetLocalTextNew(s, "PrefabTextItem_436156489_Text"))
    }
    gDf() {
        var t = this.CNe?.GetTaskDataList();
        if (t) {
            var i = t.length,
                r = [];
            for (let e = 0; e < i; ++e) r.push({
                TaskData: t[e],
                ShowDecoration: e !== i - 1
            });
            this.qoh?.RefreshByData(r)
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t, i, e = e[0];
        if ("NewPlayer_Award" === e || e.includes("NewPlayer_AwardSlot")) return i = (t = this.qoh?.GetLayoutItemByIndex(0))?.GetReceiveBtn(), "NewPlayer_Award" === e ? i ? [i, i] : void 0 : (e = t?.GetGuideUiItem("0")) && i ? [i, e] : void 0
    }
}
exports.ActivityNewPlayerSupportSubView = ActivityNewPlayerSupportSubView;
class ActivityNewPlayerSupportEntranceItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.H5f = () => {}, this.l4e = void 0, this.j5f = () => {
            this.H5f?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.j5f]
        ]
    }
    OnBeforeDestroy() {
        this.l4e && (RedDotController_1.RedDotController.UnBindGivenUi(this.l4e, this.GetItem(2)), this.l4e = void 0)
    }
    SetEntranceFunc(e) {
        this.H5f = e
    }
    BindRedDot(e) {
        this.l4e = e, RedDotController_1.RedDotController.BindRedDot(e, this.GetItem(2))
    }
}
exports.ActivityNewPlayerSupportEntranceItem = ActivityNewPlayerSupportEntranceItem;
//# sourceMappingURL=ActivityNewPlayerSupportSubView.js.map