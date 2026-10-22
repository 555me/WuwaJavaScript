"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleLogItem = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class DangoBrawlBattleLogItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.TZl = void 0;
        this.PEM = void 0;
        this.bEM = () =>
        {
            void 0 !== this.TZl && this.IsUiActiveInHierarchy() && void 0 !== ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.FightingClock && this.Jkl(this.TZl)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UITexture], [2, UE.UISprite], [3, UE.UIText], [4, UE.UIText]]
    }
    OnStart()
    {
        super.OnStart();
        this.PEM = TimerSystem_1.GameplayTimerSystem.Forever(this.bEM, DangoBrawlBattleLogItem.DEM)
    }
    OnBeforeDestroy()
    {
        void 0 !== this.PEM && (TimerSystem_1.GameplayTimerSystem.Has(this.PEM) && TimerSystem_1.GameplayTimerSystem.Remove(this.PEM); this.PEM = void 0), super.OnBeforeDestroy()
    }
    Jkl(e)
    {
        this.GetText(4)?.SetText("" + e.Value)
    }
    Refresh(e, i, t)
    {
        this.TZl = e;
        this.Jkl(e);
        var r = this.GetSprite(2);
        r?.SetFillAmount(e.DamagePercent), r?.SetChangeColor(e.IsHeal, r.changeColor);
        let a = "";
        s = "";
        o = !1;
        n = "";
        switch (e.Source)
        {
            case 0:
            case 4:
                var g = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigById(e.ConfigId);
                void 0 !== g && (a = g.IconHandBook; s = g.Name, void 0 !== (g = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(g.Quality))) && (o = !0; n = g.HandBookSmallItemIcon);
                break;
            case 1:
            case 8:
                g = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(e.ConfigId);
                void 0 !== g && (a = g.Icon; s = g.Name);
                break;
            case 3:
                s = "DangoBrawlBuff_Name_04";
                a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_BuffIcon_02_a");
                break;
            case 7:
                s = "DangoBrawlBuff_Name_03";
                a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_BuffIcon_07_a")
        }
        this.SetTextureByPath(a; this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), s);
        r = this.GetTexture(0);
        r?.SetUIActive(o), o && this.SetTextureByPath(n, r)
    }
}(exports.DangoBrawlBattleLogItem = DangoBrawlBattleLogItem).DEM = 100;
//# sourceMappingURL=DangoBrawlBattleLogItem.js.map
