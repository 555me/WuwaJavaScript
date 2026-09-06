"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleLogPanel = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
DangoBrawlBattleLogItem_1 = require("./DangoBrawlBattleLogItem");
DangoBrawlBattleLogToggle_1 = require("./DangoBrawlBattleLogToggle");
class DangoBrawlBattleLogPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Ji0 = !0;
        this.uaM = !0;
        this.ScrollView = void 0;
        this.caM = void 0;
        this.daM = void 0;
        this.maM = () => new DangoBrawlBattleLogItem_1.DangoBrawlBattleLogItem;
        this.gaM = t =>
        {
            1 === t && (this.uaM = !0; this.GetExtendToggle(1)?.SetToggleState(0); this.bl())
        };
        this.faM = t =>
        {
            1 === t && (this.uaM = !1; this.GetExtendToggle(0)?.SetToggleState(0); this.bl())
        };
        this.CaM = t =>
        {
            1 === t && (this.Ji0 = !0; this.daM?.SetSelected(!1); this.bl())
        };
        this.paM = t =>
        {
            1 === t && (this.Ji0 = !1; this.caM?.SetSelected(!1); this.bl())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIExtendToggle], [2, UE.UIText], [3, UE.UILoopScrollViewComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.gaM], [1;
this.faM]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.caM = new DangoBrawlBattleLogToggle_1.DangoBrawlBattleLogToggle(!0);
        this.daM = new DangoBrawlBattleLogToggle_1.DangoBrawlBattleLogToggle(!1), await Promise.all([this.caM.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.daM.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())]);
        this.caM.SetOnToggleCallback(this.CaM);
        this.daM.SetOnToggleCallback(this.paM)
    }
    OnStart()
    {
        this.ScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3); this.GetItem(4).GetOwner(); this.maM)
    }
    SetActiveByToggle(t)
    {
        this.SetUiActive(t);
        this.bl()
    }
    OnShowInit()
    {
        this.SetActiveByToggle(!1);
        this.Ji0 = !0;
        this.uaM = !0;
        this.GetExtendToggle(0)?.SetToggleState(1, !1);
        this.GetExtendToggle(1)?.SetToggleState(0, !1);
        this.caM?.SetSelected(!0);
        this.daM?.SetSelected(!1)
    }
    RefreshOnEmit(t, i)
    {
        t === this.Ji0 && !i === this.uaM && this.bl()
    }
    bl()
    {
        if (this.RootItem.IsUIActiveSelf())
        {
            this.caM?.Refresh(this.Ji0);
            this.daM?.Refresh(this.Ji0);
            var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.Damage?.GetLog();
            if (void 0 === t) this.ScrollView?.RefreshByData([]);
            else
            {
                t = [...(this.uaM ? t.GetDamage(this.Ji0) : t.GetHeal(this.Ji0)).values()].sort((t, i) => i.Value - t.Value);
                for (const s of t) s.IsHeal = !this.uaM;
                this.ScrollView?.RefreshByData(t);
                var t = t.reduce((t, i) => t + i.Value, 0);
                i = this.uaM ? "DangoBrawlBattleUIText_011" : "DangoBrawlBattleUIText_029";
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i, t)
            }
        }
    }
}
exports.DangoBrawlBattleLogPanel = DangoBrawlBattleLogPanel;
//# sourceMappingURL=DangoBrawlBattleLogPanel.js.map
