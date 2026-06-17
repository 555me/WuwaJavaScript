"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleSkillTreeInfoView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
RoleSkillTreeInfoItem_1 = require("./RoleSkillTreeInfoItem");
class RoleSkillTreeInfoView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.OWd = void 0;
        this.qdi = () =>
        {

            this.OWd?.OnCommonItemCountAnyChange()
        };
        this.Qco = () =>
        {

            this.CloseMe()
        };
        this.f9f = () =>
        {

            this.OWd?.OnRoleSkillBranchChanged()
        };
        this.s10 = () =>
        {

            this.OWd?.OnSkillTreeNodeLevelUp()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        var e = 2 !== this.OpenParam.RoleViewAgent?.GetRoleSystemMode();
        this.OWd = new RoleSkillTreeInfoItem_1.RoleSkillTreeInfoItem;
        this.OWd.SetSkillBranchEnable(e);
        this.OWd.SetParentView(this), await this.OWd.CreateThenShowByResourceIdAsync("UiItem_RoleSkillTreeDetail"; this.GetItem(0), !1);
        this.OWd.OnBackBtnCallBack = () =>
        {

            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRoleInternalViewQuit)
        }
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleInternalViewQuit; this.Qco), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.f9f), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SkillTreeNodeLevelUp; this.s10)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange; this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleInternalViewQuit; this.Qco), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRoleSkillBranchChanged; this.f9f), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SkillTreeNodeLevelUp; this.s10)
    }
    OnBeforeShow()
    {

        this.Refresh()
    }
    async OnPlayingStartSequenceAsync()
    {

        await this.OWd?.PlayItemSequenceAsync("Start")
    }
    async OnPlayingCloseSequenceAsync()
    {

        await this.OWd?.PlayItemSequenceAsync("Close")
    }
    Refresh()
    {

        var e = this.OpenParam;
        this.OWd?.Update(e);
        this.OWd?.ShowLeftPanelByTabType(this.OWd.GetCurSkillTabShowType())
    }
}
exports.RoleSkillTreeInfoView = RoleSkillTreeInfoView;
//# sourceMappingURL=RoleSkillTreeInfoView.js.map
