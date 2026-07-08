"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HeadIconEnergyBarBase = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
CharacterAttributeTypes_1 = require("../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
VisibleStateUtil_1 = require("../../VisibleStateUtil");
BattleUiTweenAnimPlayer_1 = require("../BattleUiTweenAnimPlayer");
HeadIconEnergyBarPercentMachine_1 = require("./HeadIconEnergyBarPercentMachine");
class HeadIconEnergyBarBase extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.RoleData = void 0;
        this.Config = void 0;
        this.PlayIncreaseEffect = !1;
        this.VisibleState = 0;
        this.PercentMachine = new HeadIconEnergyBarPercentMachine_1.HeadIconEnergyBarPercentMachine;
        this.AttributeId = 0;
        this.MaxAttributeId = 0;
        this.AttributeComponent = void 0;
        this.TagComponent = void 0;
        this.TagTaskMap = void 0;
        this.TagCountTaskMap = void 0;
        this.TweenAnimPlayer = void 0;
        this.GYe = new Map;
        this.TargetPercentChanged = (t, i) =>
        {
            this.OnTargetPercentChanged()
        };
        this.pdt = (t, i, e) =>
        {
            this.OnAttributeChanged()
        };
        this.vdt = (t, i, e) =>
        {
            this.OnMaxAttributeChanged()
        }
    }
    SetVisible(t; i = 0)
    {
        var e = this.GetVisible();
        i = (this.VisibleState = VisibleStateUtil_1.VisibleStateUtil.SetVisible(this.VisibleState, t, i); this.GetVisible());
        e === i && this.GetActive() === i || this.SetActive(t)
    }
    GetVisible()
    {
        return VisibleStateUtil_1.VisibleStateUtil.GetVisible(this.VisibleState)
    }
    InitData(t, i)
    {
        this.RoleData = t;
        this.Config = i;
        this.PlayIncreaseEffect = i.PlayIncreaseEffect;
        this.AttributeComponent = this.RoleData.AttributeComponent;
        this.TagComponent = this.RoleData.GameplayTagComponent;
        this.AttributeId = i.AttributeId;
        this.MaxAttributeId = CharacterAttributeTypes_1.attributeIdsWithMax.get(this.AttributeId) ?? 0
    }
    InitByPath(t, i)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "加载头像能量条", ["path", i]);
        this.CreateByPathAsync(i, t)
    }
    ChangeParent(t)
    {
        this.ParentUiItem !== t && (this.ParentUiItem = t; this.GetOriginalItem().SetUIParent(t, !0))
    }
    Tick(t)
    {
        this.IsShowOrShowing && this.PercentMachine.Update(t) && this.OnBarPercentChanged()
    }
    OnStart()
    {
        super.OnStart();
        this.PercentMachine.Init(this.GetTargetAttributePercent(), 0, 400; this.TargetPercentChanged)
    }
    OnBeforeShow()
    {
        this.AddEvents();
        this.GetTargetAttributePercent() !== this.PercentMachine.GetTargetPercent() && (this.PercentMachine.SetTargetPercent(this.GetTargetAttributePercent()); this.OnBarPercentChanged())
    }
    OnBeforeHide()
    {
        this.RemoveEvents()
    }
    OnBeforeDestroy()
    {
        this.kYe();
        this.Xcd();
        this.ClearAllTweenAnim()
    }
    AddEvents()
    {
        this.ListenForAttributeChanged(this.AttributeId; this.pdt);
        this.ListenForAttributeChanged(this.MaxAttributeId; this.vdt)
    }
    RemoveEvents()
    {
        this.RemoveListenAttributeChanged(this.AttributeId; this.pdt);
        this.RemoveListenAttributeChanged(this.MaxAttributeId; this.vdt)
    }
    OnAttributeChanged()
    {
        this.PercentMachine.SetTargetPercent(this.GetTargetAttributePercent());
        this.OnBarPercentChanged()
    }
    OnMaxAttributeChanged()
    {
        this.PercentMachine.SetTargetPercent(this.GetTargetAttributePercent());
        this.OnBarPercentChanged()
    }
    OnTargetPercentChanged()
    {}
    OnBarPercentChanged()
    {}
    GetTargetAttributePercent()
    {
        var t = this.AttributeComponent.GetCurrentValue(this.AttributeId);
        i = this.AttributeComponent.GetCurrentValue(this.MaxAttributeId);
        let e = 0 < i ? t / i : 0;
        return e
    }
    ListenForAttributeChanged(t, i)
    {
        var e = this.RoleData?.AttributeComponent;
        e && (e.AddListener(t, i); this.GYe.set(t, i))
    }
    RemoveListenAttributeChanged(t, i)
    {
        var e = this.AttributeComponent;
        e && (e.RemoveListener(t, i); this.GYe.delete(t))
    }
    kYe()
    {
        var t = this.AttributeComponent;
        if (t)
        {
            for (var [i, e] of this.GYe) t.RemoveListener(i, e);
            this.GYe.clear()
        }
    }
    ListenForTagAddOrRemoveChanged(t, i)
    {
        var e = this.TagComponent;
        e && (e = e.ListenForTagAddOrRemove(t, i); this.TagTaskMap || (this.TagTaskMap = new Map); this.TagTaskMap.set(t, e))
    }
    RemoveListenTagAddOrRemove(t)
    {
        (this.TagTaskMap?.get(t))?.EndTask();
        this.TagTaskMap?.delete(t)
    }
    ListenForTagCountChanged(t, i)
    {
        var e = this.TagComponent;
        e && (e = e.ListenForTagAnyCountChanged(t, i); this.TagCountTaskMap || (this.TagCountTaskMap = new Map); this.TagCountTaskMap.set(t, e))
    }
    RemoveListenTagCountChanged(t)
    {
        (this.TagCountTaskMap?.get(t))?.EndTask();
        this.TagCountTaskMap?.delete(t)
    }
    Xcd()
    {
        if (this.TagTaskMap)
        {
            for (const t of this.TagTaskMap.values()) t.EndTask();
            this.TagTaskMap.clear()
        }
        if (this.TagCountTaskMap)
        {
            for (const i of this.TagCountTaskMap.values()) i.EndTask();
            this.TagCountTaskMap.clear()
        }
    }
    InitTweenAnim(t)
    {
        this.TweenAnimPlayer || (this.TweenAnimPlayer = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer);
        this.TweenAnimPlayer.InitTweenAnim(t; this.GetItem(t))
    }
    PlayTweenAnim(t)
    {
        this.TweenAnimPlayer?.PlayTweenAnim(t)
    }
    StopTweenAnim(t)
    {
        this.TweenAnimPlayer?.StopTweenAnim(t)
    }
    ClearAllTweenAnim()
    {
        this.TweenAnimPlayer?.Clear()
    }
}
exports.HeadIconEnergyBarBase = HeadIconEnergyBarBase;
//# sourceMappingURL=HeadIconEnergyBarBase.js.map
