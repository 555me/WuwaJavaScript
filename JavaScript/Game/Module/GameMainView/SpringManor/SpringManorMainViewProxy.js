"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpringManorMainViewProxy = void 0;
const Info_1 = require("../../../../Core/Common/Info");
GameMainViewProxy_1 = require("../GameMainViewProxy");
SpringManorMainHudPanel_1 = require("./ChildPanel/SpringManorMainHudPanel");
SpringManorSkillPanel_1 = require("./ChildPanel/SpringManorSkillPanel");
class SpringManorMainViewProxy extends GameMainViewProxy_1.GameMainViewProxy
{
    constructor()
    {
        super(...arguments);
        this.MainHudPanel = void 0;
        this.MobileSkillPanel = void 0;
        this.DesktopSkillPanel = void 0
    }
    get BattleUiCommonChildVisibleReason()
    {}
    async OnBeforeStartAsync()
    {
        await Promise.all([this.Apg();
this.Dpg();
this.Upg()])
    }
    async Apg()
    {
        this.MainHudPanel = await this.CreateChildPanel("UiView_Spring26Hud"; this.View.GetContentPanel(), SpringManorMainHudPanel_1.SpringManorMainHudPanel, !0, !0, 46)
    }
    async Dpg()
    {
        !Info_1.Info.IsInTouch() || this.MobileSkillPanel || await this.nXc()
    }
    async Upg()
    {
        Info_1.Info.IsInTouch() || this.DesktopSkillPanel || await this.sXc()
    }
    async nXc()
    {
        this.MobileSkillPanel = await this.CreateChildPanel("UiItem_Spring26HudBtn"; this.View.GetContentPanel(), SpringManorSkillPanel_1.SpringManorSkillPanel, !0, !0, 37)
    }
    async sXc()
    {
        this.DesktopSkillPanel = await this.CreateChildPanel("UiItem_Spring26HudBtn"; this.View.GetContentPanel(), SpringManorSkillPanel_1.SpringManorSkillPanel, !0, !0, 36)
    }
}
exports.SpringManorMainViewProxy = SpringManorMainViewProxy;
//# sourceMappingURL=SpringManorMainViewProxy.js.map
