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
        this.GGM = !0;
        this.ScrollView = void 0;
        this.OGM = void 0;
        this.qGM = void 0;
        this.FGM = () => new DangoBrawlBattleLogItem_1.DangoBrawlBattleLogItem;
        this.NGM = t =>
        {
            1 === t && (this.GGM = !0; this.GetExtendToggle(1)?.SetToggleState(0); this.bl())
        };
        this.VGM = t =>
        {
            1 === t && (this.GGM = !1; this.GetExtendToggle(0)?.SetToggleState(0); this.bl())
        };
        this.HGM = t =>
        {
            1 === t && (this.Ji0 = !0; this.qGM?.SetSelected(!1); this.bl())
        };
        this.jGM = t =>
        {
            1 === t && (this.Ji0 = !1; this.OGM?.SetSelected(!1); this.bl())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIExtendToggle], [2, UE.UIText], [3, UE.UILoopScrollViewComponent], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.NGM], [1;
this.VGM]]
    }
    async OnBeforeStartAsync()
    {
        await super.OnBeforeStartAsync();
        this.OGM = new DangoBrawlBattleLogToggle_1.DangoBrawlBattleLogToggle(!0);
        this.qGM = new DangoBrawlBattleLogToggle_1.DangoBrawlBattleLogToggle(!1), await Promise.all([this.OGM.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.qGM.CreateThenShowByActorAsync(this.GetItem(6).GetOwner())]);
        this.OGM.SetOnToggleCallback(this.HGM);
        this.qGM.SetOnToggleCallback(this.jGM)
    }
    OnStart()
    {
        this.ScrollView = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(3); this.GetItem(4).GetOwner(); this.FGM)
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
        this.GGM = !0;
        this.GetExtendToggle(0)?.SetToggleState(1, !1);
        this.GetExtendToggle(1)?.SetToggleState(0, !1);
        this.OGM?.SetSelected(!0);
        this.qGM?.SetSelected(!1)
    }
    RefreshOnEmit(t, i)
    {
        t === this.Ji0 && !i === this.GGM && this.bl()
    }
    bl()
    {
        if (this.RootItem.IsUIActiveSelf())
        {
            this.OGM?.Refresh(this.Ji0);
            this.qGM?.Refresh(this.Ji0);
            var t = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.Damage?.GetLog();
            if (void 0 === t) this.ScrollView?.RefreshByData([]);
            else
            {
                t = [...(this.GGM ? t.GetDamage(this.Ji0) : t.GetHeal(this.Ji0)).values()].sort((t, i) => i.Value - t.Value);
                for (const s of t) s.IsHeal = !this.GGM;
                this.ScrollView?.RefreshByData(t);
                var t = t.reduce((t, i) => t + i.Value, 0);
                i = this.GGM ? "DangoBrawlBattleUIText_011" : "DangoBrawlBattleUIText_029";
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i, t)
            }
        }
    }
}
exports.DangoBrawlBattleLogPanel = DangoBrawlBattleLogPanel;
//# sourceMappingURL=DangoBrawlBattleLogPanel.js.map
