"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoSkillPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    BattleSkillItem_1 = require("../../../BattleUi/Views/BattleSkillItem");
class KurotatoSkillPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.DodgeSkillItem = void 0, this.zze = () => {
            this.DodgeSkillItem.RefreshTimeDilation()
        }, this.LZe = e => {
            this.DodgeSkillItem.PauseGame(e)
        }, this.TZe = e => {
            5 === e && this.DodgeSkillItem.RefreshSkillCoolDown()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async InitializeAsync() {
        this.DodgeSkillItem = await this.NewStaticChildViewAsync(this.GetItem(0)
            .GetOwner(), BattleSkillItem_1.BattleSkillItem)
    }
    OnStart() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.InitBattleSkillData(), this.GUd()
    }
    GUd() {
        this.DodgeSkillItem.Refresh(ModelManager_1.ModelManager.KurotatoModel.BattleData.GetBattleSkillData(
            InputMappingsDefine_1.actionMappings.闪避))
    }
    OnHideBattleChildViewPanel() {
        this.DodgeSkillItem.TryReleaseButton()
    }
    OnTickBattleChildViewPanel(e) {
        this.Visible && this.DodgeSkillItem.Tick(e)
    }
    AddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation, this.zze), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.PauseGame, this.LZe), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe)
    }
    RemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation, this.zze),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PauseGame, this.LZe), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe)
    }
}
exports.KurotatoSkillPanel = KurotatoSkillPanel;
//# sourceMappingURL=KurotatoSkillPanel.js.map
