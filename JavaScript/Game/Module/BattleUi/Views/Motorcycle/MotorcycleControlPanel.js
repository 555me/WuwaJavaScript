"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleControlPanel = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItemGroup_1 = require("../../../Common/InputKey/InputMultiKeyItemGroup"),
    MotorcycleControlPanelBase_1 = require("./MotorcycleControlPanelBase");
class MotorcycleControlPanel extends MotorcycleControlPanelBase_1.MotorcycleControlPanelBase {
    constructor() {
        super(...arguments), this.dJs = [], this.MYp = !1, this.ZMp = !1, this.Yef = () => {
            this.etf()
        }, this.uZe = () => {
            this.etf()
        }, this.gZe = (e, t) => {
            this.odg(e)
        }, this.TZe = e => {
            this.odg(e)
        }, this.$Mg = () => {
            this.SetVisible(1, ModelManager_1.ModelManager.BattleUiModel.ChildViewData.GetChildVisible(9))
        }, this.eEp = (e, t) => {
            -1330336472 === e && (this.MYp = t, this.odg(1))
        }, this.tEp = (e, t) => {
            464309691 === e && (this.ZMp = t, this.odg(6))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.InitChildType(46), await this.NewAllKeyItems(), this.etf(), this.SetVisible(1, ModelManager_1
            .ModelManager.BattleUiModel.ChildViewData.GetChildVisible(9)), this.Ore()
    }
    async NewAllKeyItems() {
        var e = [this.GetItem(1)
            .GetOwner(), this.GetItem(2)
            .GetOwner(), this.GetItem(3)
            .GetOwner()
        ];
        await Promise.all(e.map(async (e, t) => this.ttf(e, t)))
    }
    async ttf(e, t) {
        var i = new InputMultiKeyItemGroup_1.InputMultiKeyItemGroup;
        return await i.CreateByActorAsync(e), this.dJs.push(i), i
    }
    etf() {
        this.ndg(), this.zef(), this.sdg()
    }
    ndg() {
        this.eht(0, 1, InputMappingsDefine_1.actionMappings.载具漂移, "HotKeyText_MotorDrift_Name")
    }
    zef() {
        this.eht(1, 6, InputMappingsDefine_1.actionMappings.载具子弹跳, void 0, InputMappingsDefine_1.actionMappings
            .载具子弹跳1, "HotKeyText_MotorJump_Name")
    }
    sdg() {
        this.eht(2, 8, InputMappingsDefine_1.actionMappings.载具退场技和下车, "HotKeyText_MotorOff_Name")
    }
    eht(e, t, i, s, n, r) {
        this.dJs[e].Refresh({
            SingleActionOrAxisKeyItem: {
                ActionOrAxisName: i,
                DescriptionId: s,
                Index: 0
            },
            DoubleActionOrAxisKeyItem: n ? {
                ActionOrAxisName: n,
                DescriptionId: r,
                Index: 0
            } : void 0,
            LinkString: "/"
        }), this.adg(t, e)
    }
    OnBeforeDestroy() {
        super.OnBeforeDestroy();
        for (const e of this.dJs) e.Destroy();
        this.dJs.length = 0, this.kre()
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleBulletJumpChanged, this.Yef),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this.uZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, this.gZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this.TZe),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonPanelVisibleChange, this.$Mg),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleFlyTagChanged, this.eEp),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleCannonTagChanged, this.tEp)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleBulletJumpChanged, this
            .Yef), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonDataRefresh, this
            .uZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonEnableRefresh, this
                .gZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh, this
                .TZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnSkillButtonPanelVisibleChange, this.$Mg), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.BattleUiMotorcycleFlyTagChanged, this.eEp), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.BattleUiMotorcycleCannonTagChanged, this.tEp)
    }
    odg(e) {
        1 === e ? this.adg(e, 0) : 6 === e ? this.adg(e, 1) : 8 === e && this.adg(e, 2)
    }
    adg(e, t) {
        let i = !0;
        i = !!ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsShowBulletJumpLeftClick && !(1 === e &&
            this.MYp || 6 === e && this.ZMp) && (ModelManager_1.ModelManager.SkillButtonUiModel
            .GetSkillButtonDataByButton(e)
            ?.IsEnable() ?? !1), this.dJs[t].SetActive(i)
    }
}
exports.MotorcycleControlPanel = MotorcycleControlPanel;
//# sourceMappingURL=MotorcycleControlPanel.js.map
