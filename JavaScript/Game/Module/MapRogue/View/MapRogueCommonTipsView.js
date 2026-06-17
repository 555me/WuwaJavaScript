"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapRogueCommonTipsView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class MapRogueCommonTipsView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Go1 = 0, this.QJu = () => {
            this.UiViewSequence.HasSequenceNameInPlaying(this.UiViewSequence.StartSequenceName) && this
                .UiViewSequence.StopSequenceByKey(this.UiViewSequence.StartSequenceName, !0, !0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [0, this.QJu]
        ]
    }
    OnAfterShow() {
        this.CloseMe(() => {
            ModelManager_1.ModelManager.MapRogueModel.ExecuteOpData(this.Go1)
        })
    }
    OnStart() {
        this.Go1 = this.OpenParam
    }
    OnBeforeShow() {}
}
exports.MapRogueCommonTipsView = MapRogueCommonTipsView;
//# sourceMappingURL=MapRogueCommonTipsView.js.map
