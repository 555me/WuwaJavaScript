"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CommonRoleSkillBranchSwitchItem = exports.CommonRoleSkillBranchSwitchFunction = exports.SkillBranchSwitchItemGroup = void 0;
const Log_1 = require("../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class SkillBranchSwitchItemGroup
{

    constructor(t, i)
    {

        this.SpriteTagIcon = t;
        this.ActiveIndexHandler = i
    }
}
exports.SkillBranchSwitchItemGroup = SkillBranchSwitchItemGroup;
class CommonRoleSkillBranchSwitchFunction
{

    constructor()
    {

        this.SkillItemGroups = [];
        this.SwitchBranchHandler = void 0;
        this.Toggle = void 0;
        this.SetSpriteByPath = void 0;
        this.OnToggleStateChange = t =>
        {

            t = 1 === t ? 0 : 1;
            this.SetActiveBranchIndex(t);
            this.SwitchBranchHandler?.(t)
        }
    }
    aBC(t, i)
    {

        t = this.SkillItemGroups[t];
        t && t.ActiveIndexHandler?.(i)
    }
    SetActiveBranchIndex(i)
    {

        this.Toggle?.SetToggleState(1 === i ? 0 : 1, !1);
        for (let t = 0; t < this.SkillItemGroups.length; t++) this.aBC(t; t === i)
    }
    RefreshIcon(i)
    {

        for (let t = 0; t < this.SkillItemGroups.length; t++)
        {

            var e = this.SkillItemGroups[t].SpriteTagIcon;
            e && this.SetSpriteByPath?.(i(t), e, !1)
        }
    }
}
exports.CommonRoleSkillBranchSwitchFunction = CommonRoleSkillBranchSwitchFunction;
class CommonRoleSkillBranchSwitchItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.CommonRoleSkillBranchSwitchFunction = void 0;
        this.SwitchBranchHandler = void 0;
        this.OnToggleStateChange = t =>
        {

            this.CommonRoleSkillBranchSwitchFunction?.OnToggleStateChange(t)
        }
    }
    CreateCommonRoleSkillBranchSwitchFunction()
    {

        var t = new CommonRoleSkillBranchSwitchFunction;
        return t.Toggle = this.GetBranchToggle();
        t.SkillItemGroups = this.CollectBranchItems();
        t.SetSpriteByPath = (t, i, e) =>
        {

            this.SetSpriteByPath(t, i, e)
        };
        t.SwitchBranchHandler = this.SwitchBranchHandler, t
    }
    OnStart()
    {

        this.CommonRoleSkillBranchSwitchFunction = this.CreateCommonRoleSkillBranchSwitchFunction()
    }
    SetActiveBranchIndex(t)
    {

        this.CommonRoleSkillBranchSwitchFunction?.SetActiveBranchIndex(t)
    }
    RefreshIcon(t)
    {

        this.CommonRoleSkillBranchSwitchFunction?.RefreshIcon(t)
    }
    SetToggleInteractive(t)
    {

        t || Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 95, "[玩法技能分支] 设置技能分支切换按钮不可交互");
        this.GetBranchToggle()?.SetSelfInteractive(t)
    }
}
exports.CommonRoleSkillBranchSwitchItem = CommonRoleSkillBranchSwitchItem;
//# sourceMappingURL=CommonRoleSkillBranchSwitchItem.js.map
