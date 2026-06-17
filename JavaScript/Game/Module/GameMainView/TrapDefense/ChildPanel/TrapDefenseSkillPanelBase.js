"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseSkillPanelBase = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel");
TrapDefenseBattleSkillExploreItem_1 = require("../ChildItem/TrapDefenseBattleSkillExploreItem");
TrapDefenseBattleSkillItem_1 = require("../ChildItem/TrapDefenseBattleSkillItem");
class TrapDefenseSkillPanelBase extends BattleChildViewPanel_1.BattleChildViewPanel
{

    constructor()
    {

        super(...arguments);
        this.BattleSkillItemList = [];
        this.DataMap = new Map;
        this.zze = () =>
        {

            for (const e of this.BattleSkillItemList) e.RefreshTimeDilation()
        };
        this.LZe = e =>
        {

            for (const t of this.BattleSkillItemList) t.PauseGame(e)
        };
        this.EZe = e =>
        {

            this.mXc(e)
        };
        this.TZe = e =>
        {

            this.mXc(e)
        }
    }
    OnStart()
    {

        this.cZe();
        this.OnChildStart()
    }
    OnAfterShow()
    {

        for (const e of this.BattleSkillItemList) e.RefreshEnable(!0)
    }
    OnShowBattleChildViewPanel()
    {

        for (const e of this.BattleSkillItemList) e.RefreshSkillCoolDownOnShow()
    }
    OnHideBattleChildViewPanel()
    {

        for (const e of this.BattleSkillItemList) e.IsShowOrShowing && e.TryReleaseButton()
    }
    OnTickBattleChildViewPanel(e)
    {

        if (this.Visible)
            for (const t of this.BattleSkillItemList) t.Tick(e)
    }
    AddEvents()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TriggerUiTimeDilation; this.zze), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PauseGame; this.LZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; this.EZe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSkillButtonCdRefresh; this.TZe)
    }
    RemoveEvents()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TriggerUiTimeDilation; this.zze), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PauseGame; this.LZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonSkillIdRefresh; this.EZe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSkillButtonCdRefresh; this.TZe)
    }
    cZe()
    {

        var t = this.GetActionNameList();
        for (let e = 0; e < t.length; e++)
        {

            var i = t[e];
            s = this.BattleSkillItemList[e];
            i = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetSkillData(i);
            s.Refresh(i);
            this.DataMap.set(e, i)
        }
    }
    mXc(e)
    {

        var t;
        i = this.GetActionNameList();
        for (const s of this.DataMap.values()) s.GetButtonType() === e && 0 <= (t = i.indexOf(s.GetActionName())) && this.BattleSkillItemList[t].Refresh(s)
    }
    async NewBattleSkillItem(e, t, i)
    {

        let s = void 0;
        return s = i ? await this.NewStaticChildViewAsync(e, TrapDefenseBattleSkillExploreItem_1.TrapDefenseBattleSkillExploreItem, t) : await this.NewStaticChildViewAsync(e, TrapDefenseBattleSkillItem_1.TrapDefenseBattleSkillItem, t);
        this.BattleSkillItemList.push(s), s
    }
    OnChildStart()
    {}
}
exports.TrapDefenseSkillPanelBase = TrapDefenseSkillPanelBase;
//# sourceMappingURL=TrapDefenseSkillPanelBase.js.map
