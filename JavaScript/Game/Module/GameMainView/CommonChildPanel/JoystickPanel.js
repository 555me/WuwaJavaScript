"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.JoystickPanel = void 0;
const Stats_1 = require("../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BattleChildViewPanel_1 = require("../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    Joystick_1 = require("../../BattleUi/Views/Joystick"),
    forbidMoveTagId = 1616400338;
class JoystickPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
        constructor() {
            super(...arguments), this.TJe = void 0, this.X9e = void 0, this.fHe = () => {
                var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
                this.X9e = e.EntityHandle, this.jJe()
            }
        }
        InitializeTemp() {
            this.X9e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity
        }
        async InitializeAsync() {
            await Promise.all([this.v6u()])
        }
        OnShowBattleChildViewPanel() {
            this.TJe?.ShowBattleVisibleChildView()
        }
        OnHideBattleChildViewPanel() {
            this.TJe?.HideBattleVisibleChildView()
        }
        OnTickBattleChildViewPanel(e) {
            JoystickPanel.y6u.Start(), this.TJe?.Tick(e), JoystickPanel.y6u.Stop()
        }
        Reset() {
            this.TJe = void 0
        }
        AddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.fHe)
        }
        RemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.fHe)
        }
        async v6u() {
            this.TJe = await this.NewStaticChildViewAsync(this.RootItem.GetOwner(), Joystick_1.Joystick, this
                .RootItem), this.jJe()
        }
        jJe() {
            this.TJe && (this.ClearAllTagSignificantChangedCallback(), this.ListenForTagSignificantChanged(this.X9e,
                forbidMoveTagId, (e, t) => {
                    this.TJe.SetForbidMove(t)
                }), this.TJe.SetForbidMove(this.ContainsTag(this.X9e, forbidMoveTagId)))
        }
    }(exports.JoystickPanel = JoystickPanel)
    .y6u = Stats_1.Stat.Create("JoystickPanelTickStats");
//# sourceMappingURL=JoystickPanel.js.map
