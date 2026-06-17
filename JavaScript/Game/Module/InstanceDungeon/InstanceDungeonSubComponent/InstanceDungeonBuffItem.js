"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InstanceDungeonBuffItem = void 0;
const ue_1 = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class InstanceDungeonBuffItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Uth = void 0, this.Gli = () => {
            var e = {
                InstanceId: ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId,
                InfoType: this.Uth ? this.Uth.BuffInfoType : 0
            };
            UiManager_1.UiManager.OpenView("InstanceDungeonMonsterPreView", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, ue_1.UIText],
            [1, ue_1.UIButtonComponent],
            [2, ue_1.UIText]
        ], this.BtnBindInfo = [
            [1, this.Gli]
        ]
    }
    RefreshItem(e, t, i = 0) {
        switch (this.Uth = {
                BuffText: e,
                ShowMonsterPreview: t,
                BuffInfoType: i
            }, this.Uth.BuffInfoType) {
            case 0:
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "PrefabTextItem_3585581324_Text");
                break;
            case 1:
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "WeeklyBossInfo_OuterTitle")
        }
        this.GetButton(1)
            .RootUIComp.SetUIActive(t), e ? (this.GetText(0)
                .SetUIActive(!0), this.GetText(0)
                .ShowTextNew(e)) : this.GetText(0)
            .SetUIActive(!1)
    }
}
exports.InstanceDungeonBuffItem = InstanceDungeonBuffItem;
//# sourceMappingURL=InstanceDungeonBuffItem.js.map
