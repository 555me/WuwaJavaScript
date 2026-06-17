"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityRegressDoubleDropView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    ActivityRegressMainSubViewBase_1 = require("../Base/ActivityRegressMainSubViewBase"),
    ActivityRegressDoubleDropChallengeItem_1 = require("../Task/DoubleDrop/ActivityRegressDoubleDropChallengeItem");
class ActivityRegressDoubleDropView extends ActivityRegressMainSubViewBase_1.ActivityRegressMainSubViewBase {
    constructor() {
        super(...arguments), this.B_1 = void 0, this.k_1 = void 0
    }
    OnStart() {
        super.OnStart()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.B_1 = new ActivityRegressDoubleDropChallengeItem_1.ActivityRegressDoubleDropChallengeItem(1);
        var e = this.GetItem(0),
            e = (await this.B_1.CreateThenShowByActorAsync(e.GetOwner()), this.k_1 =
                new ActivityRegressDoubleDropChallengeItem_1.ActivityRegressDoubleDropChallengeItem(2), this
                .GetItem(1));
        await this.k_1.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnBeforeShow() {
        super.OnBeforeShow(), ModelManager_1.ModelManager.ActivityRegressModel.MarkDoubleDropReminderShown(),
            ModelManager_1.ModelManager.ActivityRegressModel.ActivityData.MarkDoubleDropFirstRedDotShown()
    }
}
exports.ActivityRegressDoubleDropView = ActivityRegressDoubleDropView;
//# sourceMappingURL=ActivityRegressDoubleDropView.js.map
