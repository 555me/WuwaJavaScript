"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDungeonSuccessSettleView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDungeonSettleItem_1 = require("./Item/FloroRanchDungeonSettleItem");
class FloroRanchDungeonSuccessSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.mHu = void 0, this.Wuu = () => {
            var e, o = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
            o && (o = o.Id, e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
                FloroRanchController_1.FloroRanchController.SendFloroRanchPlayUnlimitedModeRequest(o, e,
                    e => {
                        void 0 !== e && this.CloseMe(e => {
                            e && ModelManager_1.ModelManager.FloroRanchGamePlayModel
                                .ChangeState(2)
                        })
                    }))
        }, this.Huu = () => {
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.ExitGame(!0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.Wuu],
            [2, this.Huu]
        ]
    }
    async OnBeforeStartAsync() {
        this.mHu = new FloroRanchDungeonSettleItem_1.FloroRanchDungeonSettleItem, await this.mHu
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())
    }
    OnBeforeShow() {
        var e = this.OpenParam,
            o = e?.H4u;
        void 0 === e || void 0 === o ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58,
            "弗洛洛牧场副本成功结算界面参数错误") : (this.mHu.RefreshAsync(o), this.GetButton(1)
            .RootUIComp.SetUIActive(o.BSu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnFloroRanchSuccessSettleViewOpen, o.BSu))
    }
}
exports.FloroRanchDungeonSuccessSettleView = FloroRanchDungeonSuccessSettleView;
//# sourceMappingURL=FloroRanchDungeonSuccessSettleView.js.map
