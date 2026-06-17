"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopGridItem = void 0;
const MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class RoleDevelopGridItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid {
    OnSelected(e) {
        this.SetSelected(!0, !0)
    }
    OnDeselected(e) {
        this.SetSelected(!1, !0)
    }
    OnRefresh(e, r, t) {
        var o = (this.Data = e)
            .GetId(),
            i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o);
        let a = e.GetDevelopRoleData()
            .GetName();
        var l = ModelManager_1.ModelManager.RoleModel.IsRoleOwned(o),
            n = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === o,
            M = void 0 !== ModelManager_1.ModelManager.SceneTeamModel.GetTeamItem(o, {
                ParamType: 0,
                OnlyMyRole: !0
            }),
            d = (l && (d = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o), a = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew("Text_LevelShow_Text"), a = StringUtils_1.StringUtils
                .Format(a, d.GetLevelData()
                    .GetLevel()
                    .toString())), ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(o)),
            e = {
                Type: 2,
                Data: e,
                ItemConfigId: o,
                SkinId: void 0 !== d ? d.GetItemId() : i.SkinId,
                BottomText: a,
                ElementId: i.ElementId,
                IsShowLock: !l && !n,
                IsDisable: !l,
                IsRoleDevelopTagMark: n,
                IsInTeam: M
            };
        this.Apply(e), this.SetSelected(r)
    }
    GetKey() {
        return this.Data.GetId()
    }
}
exports.RoleDevelopGridItem = RoleDevelopGridItem;
//# sourceMappingURL=RoleDevelopGridItem.js.map
