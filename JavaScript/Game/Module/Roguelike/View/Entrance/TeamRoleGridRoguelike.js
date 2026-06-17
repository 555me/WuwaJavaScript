"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TeamRoleGridRoguelike = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    TeamRoleGridBase_1 = require("../../../RoleSelect/TeamRoleGridBase");
class TeamRoleGridRoguelike extends TeamRoleGridBase_1.TeamRoleGridBase {
    GetRoleParameters(e, r) {
        var a = ModelManager_1.ModelManager.RoguelikeModel.GetEntranceViewModel()
            .RoleShowLevel;
        return r.GetLevelData()
            .GetLevel() < a && (e.BottomTextId = void 0, e.BottomTextParameter = void 0, e.AddLevel = a), e
    }
}
exports.TeamRoleGridRoguelike = TeamRoleGridRoguelike;
//# sourceMappingURL=TeamRoleGridRoguelike.js.map
