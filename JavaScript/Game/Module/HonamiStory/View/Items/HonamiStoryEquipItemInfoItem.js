"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryEquipItemInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class HonamiStoryEquipItemInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    Refresh(e, i, t) {
        var r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryBuffTemp(e.BuffId);
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "HonamiStory_EquipEffect", new LguiUtil_1
                .TableTextArgNew(r.Name)), this.GetText(0)
            .SetChangeColor(!0, this.GetText(0)
                .changeColor);
        let a = !1;
        e = (a = e.FromTeamView ? ModelManager_1.ModelManager.RoleModel.IsShowSkillResume : ModelManager_1
                .ModelManager.HonamiStoryModel.GetSkillDescMode()) ? r.DescSimple : r.Desc, r = a ? r
            .DescSimpleArgs : r.DescArgs;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e, ...r), this.GetText(1)
            .SetChangeColor(!0, this.GetText(1)
                .changeColor), this.GetSprite(2)
            .SetUIActive(!0), this.GetSprite(3)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1), this.GetText(6)
            .SetUIActive(!1)
    }
}
exports.HonamiStoryEquipItemInfoItem = HonamiStoryEquipItemInfoItem;
//# sourceMappingURL=HonamiStoryEquipItemInfoItem.js.map
