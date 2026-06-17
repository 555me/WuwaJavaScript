"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomBattleFettersObtainView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GenericScrollView_1 = require("../../../Util/ScrollView/GenericScrollView"),
    PhantomUtil_1 = require("../../PhantomUtil"),
    PhantomBattleItemView_1 = require("./PhantomBattleItemView");
class PhantomBattleFettersObtainView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.X6i = void 0, this.$6i = void 0, this.Y6i = (e, t, i) => {
            t = new PhantomBattleItemView_1.PhantomFettersObtainItem(t);
            return t.Init(), t.Update(e), t.BindOnItemButtonClickedCallback(this.J6i), {
                Key: i,
                Value: t
            }
        }, this.J6i = e => {
            ControllerHolder_1.ControllerHolder.AdventureGuideController.JumpToTargetView(
                "MonsterDetectView", ConfigManager_1.ConfigManager.CalabashConfig
                .GetCalabashDevelopRewardByMonsterId(e)
                ?.MonsterProbeId)
        }, this.m2e = () => {
            ModelManager_1.ModelManager.PhantomBattleModel.CurrentSelectedFetter = this.X6i, this.CloseMe(),
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VisionFilterMonster);
            var e = ModelManager_1.ModelManager.RoleModel.GetBattleTeamFirstRoleId();
            void 0 === e || UiManager_1.UiManager.IsViewShow("VisionEquipmentView") || (UiManager_1
                .UiManager.IsViewShow("PhantomBattleFettersView") ? PhantomUtil_1.PhantomUtil
                .CloseAndOpenVisionEquipmentView("PhantomBattleFettersView", e) : PhantomUtil_1
                .PhantomUtil.OpenVisionEquipmentView(e))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.m2e]
        ]
    }
    OnStart() {
        var e = this.OpenParam;
        this.$6i = new GenericScrollView_1.GenericScrollView(this.GetScrollViewWithScrollbar(0), this.Y6i), this
            .ShowFettersObtainView(e)
    }
    ShowFettersObtainView(e) {
        this.SetActive(!0), this.X6i = e
    }
    OnBeforeDestroy() {
        this.$6i.ClearChildren()
    }
}
exports.PhantomBattleFettersObtainView = PhantomBattleFettersObtainView;
//# sourceMappingURL=PhantomBattleFettersObtainView.js.map
