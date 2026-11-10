"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillButtonIndexData = void 0;
const Log_1 = require("../../../Core/Common/Log");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
class SkillButtonIndexData
{
    constructor()
    {
        this.IsNormalButtonTypeList = !1;
        this.ButtonTypeList = [];
        this.ButtonIndexConfigList = [];
        this.ButtonIndexIsDesktop = !1;
        this.DefaultButtonTypeList = [];
        this.ButtonIndexTagIdList = [];
        this.ButtonIndexTagIdSet = new Set;
        this.ButtonIndexTypeList = [];
        this.ButtonTypeTagMap = new Map;
        this.MotorPadButtonTypeList = [];
        this.IsRoundJoystick = !1;
        this.MotorPadButtonTypeTagMap = new Map;
        this.MotorJoystickPadButtonTypeTagMap = new Map
    }
    RefreshSkillButtonIndex(t)
    {
        this.IsNormalButtonTypeList = !1;
        var i, s;
        h = t.Entity.GetComponent(227);
        let o = 0;
        for (const e of this.ButtonIndexTagIdList)
        {
            let t = !0;
            for (const r of e)
                if (!h.HasTag(r))
                {
                    t = !1;
                    break
                } if (t) return void(this.ButtonTypeList = this.ButtonIndexTypeList[o]);
            o++
        }
        for ([i, s] of this.ButtonTypeTagMap)
            if (h.HasTag(i)) return void(this.ButtonTypeList = s);
        this.ButtonTypeList = this.DefaultButtonTypeList;
        this.IsNormalButtonTypeList = !0
    }
    RefreshSkillButtonIndexByTag(t, i)
    {
        !this.IsNormalButtonTypeList || (this.IsNormalButtonTypeList = !1; this.ButtonIndexTagIdSet.has(i)) ? this.RefreshSkillButtonIndex(t) : (i = this.ButtonTypeTagMap.get(i)) ? this.ButtonTypeList = i : (this.ButtonTypeList = this.DefaultButtonTypeList; this.IsNormalButtonTypeList = !0)
    }
    UpdateSkillButtonIndexConfigList(t, i)
    {
        this.ButtonIndexIsDesktop = i;
        this.ButtonIndexConfigList.length = 0;
        this.ButtonIndexConfigList.push(...t);
        this.ButtonIndexConfigList.sort((t, i) => t.Id - i.Id);
        this.hmS()
    }
    UpdateSkillButtonIndexConfig(t, i)
    {
        this.ButtonIndexIsDesktop = i;
        this.ButtonIndexConfigList.length = 0, t && this.ButtonIndexConfigList.push(t);
        this.hmS()
    }
    UpdateIsDesktop(t)
    {
        this.ButtonIndexIsDesktop !== t && (this.ButtonIndexIsDesktop = t; this.hmS())
    }
    hmS()
    {
        if (this.ButtonIndexTagIdList.length = 0; this.ButtonIndexTagIdSet.clear(); this.ButtonIndexTypeList.length = 0; this.ButtonTypeTagMap.clear(); this.DefaultButtonTypeList.length = 0, !(this.ButtonIndexConfigList.length <= 0))
            for (const o of this.ButtonIndexConfigList)
            {
                for (const e of o.TagList)
                {
                    var t = [];
                    for (const r of e.ArrayString)
                    {
                        var i = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(r);
                        i ? (t.push(i); this.ButtonIndexTagIdSet.add(i)) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "技能按钮索引配置了不存在的Tag", ["tag", r], ["Id", o.Id])
                    }
                    if (0 === t.length)
                    {
                        Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "技能按钮索引组合Tag出现空元素，请确认改数组最后一个元素后面没有逗号", ["Id", o.Id]);
                        break
                    }
                    this.ButtonIndexTagIdList.push(t)
                }
                var s, h;
                for (const n of this.ButtonIndexIsDesktop ? o.TagDesktopButtonTypeList : o.TagPadButtonTypeList) this.ButtonIndexTypeList.push(n.ArrayInt);
                this.ButtonIndexTagIdList.length !== this.ButtonIndexTypeList.length && Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "技能按钮索引组合Tag和按钮索引数组的数量不匹配", ["Id", o.Id], ["TagLength";
this.ButtonIndexTagIdList.length], ["ButtonLength";
this.ButtonIndexTypeList.length]);
                for ([s, h] of this.ButtonIndexIsDesktop ? o.DesktopButtonTypeMap : o.PadButtonTypeMap) this.ButtonTypeTagMap.set(s, h.ArrayInt);
                if (this.DefaultButtonTypeList.length <= 0)
                    for (const a of this.ButtonIndexIsDesktop ? o.DesktopButtonTypeList : o.PadButtonTypeList) this.DefaultButtonTypeList.push(a)
            }
    }
    RefreshMotorPadSkillButtonIndex(t, i)
    {
        this.IsRoundJoystick = i;
        var s, h;
        o = t.Entity.GetComponent(227);
        for ([s, h] of this.IsRoundJoystick ? this.MotorJoystickPadButtonTypeTagMap : this.MotorPadButtonTypeTagMap)
            if (o.HasTag(s)) return void(this.MotorPadButtonTypeList = h)
    }
    InitMotorPadSkillButtonIndexConfig()
    {
        this.MotorPadButtonTypeTagMap.clear();
        this.MotorJoystickPadButtonTypeTagMap.clear();
        for (const o of this.ButtonIndexConfigList)
        {
            for (var [t, i] of o.MotorPadButtonTypeMap) this.MotorPadButtonTypeTagMap.set(t, i.ArrayInt);
            for (var [s, h] of o.MotorJoystickPadButtonTypeMap) this.MotorJoystickPadButtonTypeTagMap.set(s, h.ArrayInt)
        }
    }
}
exports.SkillButtonIndexData = SkillButtonIndexData;
//# sourceMappingURL=SkillButtonIndexData.js.map
