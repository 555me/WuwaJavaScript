"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopSubConditionItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    SkipTaskManager_1 = require("../../../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    CoopDefines_1 = require("../CoopDefines");
class CoopSubConditionItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.uNe = () => {
            var i = ConfigManager_1.ConfigManager.CoopConfig.GetCoopTaskConfigById(this.Pe.Id);
            switch (this.Pe.TaskType) {
                case 2:
                    i.ItemId && SkipTaskManager_1.SkipTaskManager.RunByConfigId(CoopDefines_1.FUJI_ACCESSID,
                        i.ItemId), i.Condition2MapId && i.Condition2MarkId && this.Pe?.OnJumpClick();
                    break;
                case 3:
                case 4:
                    this.Pe?.OnJumpClick()
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.uNe]
        ]
    }
    Refresh(i, e, t) {
        this.Pe = i, this.GetItem(0)
            .SetUIActive(!i.IsTaskDone()), this.GetItem(2)
            .SetUIActive(i.IsTaskDone()), 0 < i.Target ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i
                .Title, i.Current.toString(), i.Target.toString()) : LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(3), i.Title), this.GetText(3)
            .SetFontOutlineColor(UE.Color.FromHex(i.IsTaskDone() ? CoopDefines_1.COOPLV_FINISH_OUTLINE_COLOR :
                CoopDefines_1.COOPLV_UNFINISH_OUTLINE_COLOR));
        i = i.IsShowJumpBtn();
        this.GetButton(1)
            .RootUIComp.SetUIActive(i)
    }
}
exports.CoopSubConditionItem = CoopSubConditionItem;
//# sourceMappingURL=CoopSubConditionItem.js.map
