"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueSelectArtifactView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    WeeklyRogueArtifactItem_1 = require("../Components/WeeklyRogueArtifactItem"),
    WeeklyRogueCaptionItem_1 = require("../Components/WeeklyRogueCaptionItem"),
    WeeklyRogueController_1 = require("../WeeklyRogueController");
class WeeklyRogueSelectArtifactView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lV_ = void 0, this.lqe = void 0, this.oEc = () => {
            var e = () => {
                    UiManager_1.UiManager.ResetToBattleView()
                },
                t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(278);
            t.FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
                .ConfirmBoxController.ShowConfirmBoxNew(t)
        }, this.tV_ = () => {
            var e = new WeeklyRogueArtifactItem_1.WeeklyRogueArtifactItem;
            return e.OnSelectedChange = this.ELt, e
        }, this.ELt = e => {
            void 0 === e ? (this.lV_?.DeselectCurrentGridProxy(), this.GetButton(3)
                .SetSelfInteractive(!1)) : (this.lV_?.SelectGridProxy(e), this.GetButton(3)
                .SetSelfInteractive(!0))
        }, this.ilo = () => {
            UiLayer_1.UiLayer.SetShowMaskLayer("WeeklyRogueSelectArtifactView.SelectArtifactRequest", !0),
                WeeklyRogueController_1.WeeklyRogueController.Instance?.SelectArtifactRequest()
                .then(e => {
                    e && (e = ModelManager_1.ModelManager.WeeklyRogueModel.SelectRoleIdList,
                        WeeklyRogueController_1.WeeklyRogueController.Instance
                        ?.RogueWeeklyStartRequest(e))
                })
                .finally(() => {
                    UiLayer_1.UiLayer.SetShowMaskLayer(
                        "WeeklyRogueSelectArtifactView.SelectArtifactRequest", !1)
                })
        }, this.tlo = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, this.ilo]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.lV_ = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.tV_), this.lqe =
            new WeeklyRogueCaptionItem_1.WeeklyRogueCaptionItem(!1), this.lqe.SetCloseCallBack(this.tlo),
            await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.lV_.RefreshByDataAsync(e)]), this.GetButton(3)
            .SetSelfInteractive(!1)
    }
    OnBeforeShow() {
        this.lV_.PlayGridAnim()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WeeklyRogueCycleRefresh, this.oEc)
    }
}
exports.WeeklyRogueSelectArtifactView = WeeklyRogueSelectArtifactView;
//# sourceMappingURL=WeeklyRogueSelectArtifactView.js.map
