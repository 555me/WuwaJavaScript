"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NewSoundLordItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LordGymController_1 = require("../../LordGym/LordGymController"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class NewSoundLordItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.GetText(3)
            ?.SetUIActive(!1)
    }
    Update(e) {
        e = e.DetectRecordData;
        if (0 !== e.Type) {
            var r = e.Conf,
                t = this.GetText(0),
                t = (LguiUtil_1.LguiUtil.SetLocalTextNew(t, r.Name), this.GetTexture(1));
            const i = r.AdditionalId;
            e.IsLock ? (this.SetTextureShowUntilLoaded(r.LockBigIcon, t), LguiUtil_1.LguiUtil.SetLocalTextNew(
                this.GetText(2), "LordGymDifficulty", "0/" + ModelManager_1.ModelManager.LordGymModel
                ?.GetGymCanFightMaxLevel(i)
                .toString())) : (this.SetTextureShowUntilLoaded(r.BigIcon, t), LordGymController_1
                .LordGymController.LordGymInfoRequest()
                .finally(() => {
                    var e = ModelManager_1.ModelManager.LordGymModel
                        .GetGymCanFightMaxLevelWithoutLockCondition(i),
                        r = ModelManager_1.ModelManager.LordGymModel.GetHasFinishLord(i);
                    LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "NewSoundLordGymDifficulty", r,
                        e)
                }))
        }
    }
}
exports.NewSoundLordItem = NewSoundLordItem;
//# sourceMappingURL=NewSoundLordItem.js.map
