"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NavigationRoleSkillPreviewToggle = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    UiNavigationViewManager_1 = require("../../../UiNavigationViewManager"),
    NavigationToggle_1 = require("../../NavigationToggle");
class NavigationRoleSkillPreviewToggle extends NavigationToggle_1.NavigationToggle {
    OnToggleClick(e) {
        var i = UiNavigationViewManager_1.UiNavigationViewManager.GetCurrentViewHandle();
        i ? (i = i.GetPanelConfigByType("RoleSkill")) && ((i = i.GetPanelHandle())
                .IsInPreview = 1 === e, i.SetSkillTreeToggleCursorActive(1 !== e)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("UiNavigation", 88, "当前没有可用的导航视图句柄", ["state", e])
    }
}
exports.NavigationRoleSkillPreviewToggle = NavigationRoleSkillPreviewToggle;
//# sourceMappingURL=NavigationRoleSkillPreviewToggle.js.map
