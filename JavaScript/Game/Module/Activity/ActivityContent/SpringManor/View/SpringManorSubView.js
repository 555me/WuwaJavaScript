"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorSubView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    MathUtils_1 = require("../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../../ConfirmBox/ConfirmBoxDefine"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class SpringManorSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.xKt = void 0, this.PWa = e => {
            e === this.ActivityBaseData?.Id && (this.jqe(), this.nOe())
        }, this.YDo = () => {
            UiManager_1.UiManager.OpenView("Spring26RewardView")
        }, this.VWu = () => {
            var e;
            this.ActivityBaseData.GetPreGuideQuestFinishState() ? ModelManager_1.ModelManager.GameModeModel
                ?.IsMulti ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "ErrorCode_2000015_Text") : ModelManager_1.ModelManager.QuestNewModel.IsInFocusMode() ?
                ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(341))
                    .FunctionMap.set(2, () => {
                        var e = ModelManager_1.ModelManager.QuestNewModel.GetCurFocusQuestId();
                        ControllerHolder_1.ControllerHolder.QuestNewController
                            .RequestCancelQuestFocusMode(e, () => {
                                ActivityControllerHolder_1.ActivityControllerHolder
                                    .SpringManorController
                                    ?.EnterBigWorldInstRequestAndUnTrackQuest()
                            })
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) :
                ActivityControllerHolder_1.ActivityControllerHolder.SpringManorController
                ?.EnterBigWorldInstRequestAndUnTrackQuest() : (e = this.ActivityBaseData
                    .GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIArtText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UISprite],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UIItem]
        ], this.BtnBindInfo = [
            [8, this.YDo]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.xKt = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo, this.xKt.SetData(this
            .ActivityBaseData), e.push(this.xKt.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())), await Promise.all(e)
    }
    OnStart() {
        this.xKt?.SetClickFunc(this.VWu), this.ActivityBaseData?.ReadFirstOpenRedDot()
    }
    OnBeforeShow() {
        this.OnRefreshView()
    }
    OnRefreshView() {
        this.upg(), this.jqe(), this.nOe()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.PWa)
    }
    nOe() {
        let e = "";
        var i = this.ActivityBaseData.GetPreGuideQuestFinishState();
        e = i ? "Spring26_Entrance_Button" : "JumpToQuestText", this.xKt?.SetBtnText(e), this.O8g()
    }
    upg() {
        var e, i, t, r = this.ActivityBaseData?.IsUnLock() ?? !1;
        this.GetItem(1)
            ?.SetUIActive(r), r && (e = (r = ModelManager_1.ModelManager.SpringManorModel)
                .GetAtmosphereLevel(), i = r.ActivityData.GetAtmosphere(), t = r.GetNextLevel(), r = r
                .GetLevelNeedExp(t), this.DOg(e, i, r), (t = ConfigManager_1.ConfigManager.SpringManorConfig
                    ?.GetLevelConfigById(e)) ? (r = MathUtils_1.MathUtils.Clamp((i - t.AtmosphereNeed) / t
                        .AtmosphereNext, 0, 1), this.GetSprite(7)
                    ?.SetFillAmount(r)) : Log_1.Log.CheckError() && Log_1.Log.Error("SpringManor", 90,
                    "获取不到等级配置！" + e))
    }
    DOg(e, i, t) {
        this.GetArtText(4)
            ?.SetText(e.toString()), this.GetText(3)
            ?.SetText(i.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                "Spring26_Atmosphere_TargetProgress", t.toString())
    }
    O8g() {
        this.ActivityBaseData?.IsUnLock() && this.xKt?.SetFunctionRedDotVisible(this.ActivityBaseData
            ?.HasActivityRedDot() ?? !1)
    }
    jqe() {
        var e = this.ActivityBaseData.GetCurrentRewardTaskProgress(),
            i = this.ActivityBaseData.GetTotalRewardTaskProgress();
        this.GetText(9)
            ?.SetText(e + "/" + i), this.GetItem(10)
            ?.SetUIActive(this.ActivityBaseData.HasRewardRedDot())
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        return 0 !== e.length && "Spring_ConfirmBtn" === e[0] && (e = this.xKt?.GetFunctionalButtonItem()) ? [e,
            e
        ] : void 0
    }
}
exports.SpringManorSubView = SpringManorSubView;
//# sourceMappingURL=SpringManorSubView.js.map
