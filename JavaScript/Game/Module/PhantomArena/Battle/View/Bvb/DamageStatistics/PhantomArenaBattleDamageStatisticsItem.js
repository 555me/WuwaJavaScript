"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaBattleDamageStatisticsItem = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    CharacterAttributeTypes_1 = require(
        "../../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LguiFloatTween_1 = require("../../../../../Util/Lgui/LguiFloatTween"),
    LguiIntTween_1 = require("../../../../../Util/Lgui/LguiIntTween"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    TWEEN_DURATION = .3,
    BURN_BLOOD_BUFF_RESULT_ID = 700020001;
class PhantomArenaBattleDamageStatisticsItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ValueTween = void 0, this.OffsetTween = void 0, this.EntityId = void 0, this
            .Entity = void 0, this.AttributeComp = void 0, this.ValueSprite = void 0, this.LerpCurve = void 0,
            this.GetAllCount = void 0, this.GetCount = void 0, this.NotifyValueChange = void 0, this.v4m = (t,
                e, i, s) => {
                var h = this.AttributeComp.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n);
                this.NotifyValueChange(this.EntityId, Math.abs(s.Damage), h, 2)
            }, this.y4m = (t, e, i, s) => {
                s.DamageData.Id !== BURN_BLOOD_BUFF_RESULT_ID && 0 === s.DamageData.CalculateType && (e = e
                    .GetComponent(186)
                    .GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.l5n), this.NotifyValueChange(
                        this.EntityId, Math.abs(s.Damage), e, 1))
            }, this.S4m = t => {
                this.ValueSprite.SetFillAmount(t)
            }, this.M4m = t => {
                this.GetOriginalItem()
                    .SetAnchorOffsetY(t)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIText]
        ]
    }
    OnStart() {
        this.ValueSprite = this.GetSprite(4), this.ValueTween = new LguiFloatTween_1.LguiFloatTween, this
            .ValueTween.BindUpdateTween(this.S4m), this.OffsetTween = new LguiIntTween_1.LguiIntTween, this
            .OffsetTween.BindUpdateTween(this.M4m)
    }
    OnDestroy() {
        this.ValueTween.Destroy(), this.OffsetTween.Destroy(), this.m$e(this.Entity), this.Entity = void 0
    }
    Kbe() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetCardDataByEntityId(this
                .EntityId),
            t = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.ConfigId);
        this.SetTextureByPath(t.BvbIcon, this.GetTexture(2))
    }
    P5e() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetCardDataByEntityId(this
                .EntityId),
            e = ConfigManager_1.ConfigManager.PhantomArenaConfig.GetPhantomBattleCardConfig(t.ConfigId),
            i = this.GetText(3);
        LguiUtil_1.LguiUtil.SetLocalTextNew(i, e.Name), i.SetChangeColor(t.IsNpcCard, i.changeColor)
    }
    WNe() {
        var t = ModelManager_1.ModelManager.PhantomArenaBattleModel.BattleData.GetCardDataByEntityId(this
            .EntityId);
        this.GetItem(0)
            .SetUIActive(!t.IsNpcCard), this.GetItem(1)
            .SetUIActive(t.IsNpcCard), this.ValueSprite.SetChangeColor(t.IsNpcCard, this.ValueSprite
                .changeColor)
    }
    Init(t, e, i) {
        this.m$e(this.Entity), this.LerpCurve = e, this.EntityId = t, this.Entity = ModelManager_1.ModelManager
            .CreatureModel.GetEntity(t)
            ?.Entity, this.AttributeComp = this.Entity?.GetComponent(186), this.c$e(this.Entity), this
            .GetOriginalItem()
            .SetAnchorOffsetY(i), this.Kbe(), this.P5e(), this.WNe()
    }
    RefreshOffsetY(t) {
        var e = this.GetOriginalItem()
            .GetAnchorOffsetY();
        this.OffsetTween.PlayTween(e, t, TWEEN_DURATION)
    }
    RefreshCount() {
        var t, e, i = this.GetAllCount();
        0 === i ? (this.ValueSprite.SetFillAmount(0), this.GetText(5)
            .SetText("0")) : (t = this.GetCount(this.EntityId), e = this.ValueSprite.GetFillAmount(), this
            .ValueTween.PlayTween(e, t / i, TWEEN_DURATION), this.GetText(5)
            .SetText(t.toString()))
    }
    c$e(t) {
        t && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharBeDamage, this.v4m) ||
            EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharBeDamage, this.v4m),
            EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharDamage, this.y4m) ||
            EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.CharDamage, this.y4m))
    }
    m$e(t) {
        t && (EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharBeDamage, this.v4m) &&
                EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharBeDamage, this.v4m),
                EventSystem_1.EventSystem.HasWithTarget(t, EventDefine_1.EEventName.CharDamage, this.y4m)) &&
            EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName.CharDamage, this.y4m)
    }
}
exports.PhantomArenaBattleDamageStatisticsItem = PhantomArenaBattleDamageStatisticsItem;
//# sourceMappingURL=PhantomArenaBattleDamageStatisticsItem.js.map
