"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewbieMainTabItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
NewbieMainDefine_1 = require("./NewbieMainDefine");
class NewbieMainTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.q30 = void 0;
        this.OnClickTab = void 0;
        this.G30 = () =>
        {
            this.q30 && this.OnClickTab?.(this.q30)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UISprite], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIText], [6, UE.UITexture], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText], [10, UE.UIText], [11, UE.UIItem], [12, UE.UIText], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UITexture], [16, UE.UITextureTransitionComponent]];
        this.BtnBindInfo = [[0;
this.G30]]
    }
    Refresh(e, i, s)
    {
        this.q30 = e;
        this.GetItem(4).SetUIActive(e.IsNew);
        this.Qbe(e);
        this.Aqe(e);
        this.UR1(e);
        this.O30(e.State);
        this.Tov(e);
        this.Rov(e);
        var a = this.GetText(2);
        LguiUtil_1.LguiUtil.SetLocalTextNew(a, e.TabConfig.TitleText);
        a.SetChangeColor(1 === e.TabConfig.Type, a.changeColor);
        this.SetSpriteByPath(e.TabConfig.TitleIcon; this.GetSprite(1), !1);
        this.F30(e)
    }
    Qbe(e)
    {
        var i = e.TabConfig;
        e = e.TabData.GetCompletedTaskCount();
        s = ModelManager_1.ModelManager.NewbieMainModel.GetTabTasksCount(i.Id);
        i = 1 === i.Type ? "NewPlayer_TaskAwards_010" : "NewPlayer_TaskAwards_019";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i, e, s)
    }
    Aqe(e)
    {
        e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? e.TabConfig.MaleTaskTexture : e.TabConfig.FemaleTaskTexture;
        this.SetTextureByPath(e; this.GetTexture(6))
    }
    UR1(e)
    {
        const i = NewbieMainDefine_1.newbieMainBgTextureResourceMap.get(e.TabConfig.Type);
        var s;
        i && ((e = this.GetTexture(15)) && (s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i[0]); this.SetTextureByPath(s, e)); s = new UiAsyncTask_1.UiAsyncTask("RefreshBgTextureTransition", async () =>
        {
            await this.s_v(i)
        }); this.RunAsyncTask(s))
    }
    async s_v(e)
    {
        var i, s, a;
        t = this.GetUiTextureTransitionComponent(16);
        t && (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[0]); s = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[1]); a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[2]); e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e[3]), await this.SetTextureTransitionByPath(i, t, 0), await this.SetTextureTransitionByPath(s, t, 1), await this.SetTextureTransitionByPath(a, t, 2), await this.SetTextureTransitionByPath(e, t, 3))
    }
    O30(e)
    {
        this.GetItem(11).SetUIActive(2 === e);
        this.GetItem(13).SetUIActive(3 === e);
        this.GetItem(8).SetUIActive(1 === e);
        this.GetItem(14).SetUIActive(0 === e);
        this.GetItem(7).SetUIActive(0 === e)
    }
    Rov(e)
    {
        var i;
        1 === e.State && (i = this.GetText(9); 1 === e.TabConfig.Type ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_001") : 2 === e.TabConfig.Type && LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_008"))
    }
    Tov(e)
    {
        var i;
        2 === e.State && (i = this.GetText(12); 2 === e.TabConfig.Type ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_014") : 1 === e.TabConfig.Type && LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_007"))
    }
    F30(e)
    {
        var i;
        1 === e.State && (1 === (i = e.TabConfig).Type ? this.N30(e) : 2 === i.Type && (i = ModelManager_1.ModelManager.NewbieMainModel.GetAcceptedTaskCount(i.Id, e.TabData), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "NewPlayer_TaskAwards_009", i)))
    }
    N30(e)
    {
        var i = this.GetText(10);
        s = e.ProgressingTask?.QuestType;
        2 === s ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_017") : 3 === s ? LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_018") : 4 === s && LguiUtil_1.LguiUtil.SetLocalTextNew(i, "NewPlayer_TaskAwards_002", e.ProgressingTask.Act)
    }
}
exports.NewbieMainTabItem = NewbieMainTabItem;
//# sourceMappingURL=NewbieMainTabItem.js.map
