"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloroRanchDebugLogUtil = void 0;
const Log_1 = require("../../../Core/Common/Log");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Macro_1 = require("../../../Core/Preprocessor/Macro");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
class FloroRanchDebugLogUtil
{
    static LogDayStart()
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.A5("新的一天")
    }
    static LogBuffActionInfo(t, e, r)
    {
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT)
        {
            let o = StringUtils_1.EMPTY_STRING;
            var i = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchBuffById(r.C7c.s5n);
            i = "" + MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name);
            o = r.h5n === Protocol_1.Aki.Protocol.GSu.Proto_BuffOpAdd ? `${t.DebugInfo()}向${e.DebugInfo()}添加buff<color=Red>【${i}】</color> ` : r.h5n === Protocol_1.Aki.Protocol.GSu.Proto_BuffOpRemove ? `${t.DebugInfo()}向${e.DebugInfo()}移除buff<color=Red>【${i}】</color> ` : r.h5n === Protocol_1.Aki.Protocol.GSu.Proto_BuffOpUpdate ? `${t.DebugInfo()}向${e.DebugInfo()}更新buff<color=Red>【${i}】</color> ` : `${t.DebugInfo()}向${e.DebugInfo()}替换buff<color=Red>【${i}】</color> `;
            this.A5(o)
        }
    }
    static LogEatActionInfo(o, t)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.A5(o.DebugInfo() + "发起吞噬" + t.DebugInfo())
    }
    static LogEvolveActionInfo(o, t)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && (t = t.EvolveData; o = `${o.DebugInfo()}进化数据刷新，等级:${t.CurLevel}，经验：${t.CurExp}, 每级经验:` + t.ExpPerLevel; this.A5(o))
    }
    static LogTagActionInfo(t, e)
    {
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT)
        {
            let o = StringUtils_1.EMPTY_STRING;
            for (const i of e.ggu)
            {
                var r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(i);
                o += r?.DebugInfo()
            }
            e = ConfigManager_1.ConfigManager.FloroRanchConfig.GetFloroRanchActionConfig(e.uHn);
            t = `${t.DebugInfo()}触发词条，目标：${o}，效果：<color=Red>【${e.Desc}】</color> `;
            this.A5(t)
        }
    }
    static LogFusionStartActionInfo(t, e)
    {
        if (Macro_1.NOT_SHIPPING_ENVIRONMENT)
        {
            let o = t.DebugInfo() + "发起融合, 融合目标";
            t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(e.cDu.Tru);
            o += " " + t.DebugInfo();
            for (const i of e.dDu)
            {
                var r = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(i);
                o += " " + r.DebugInfo()
            }
            this.A5(o)
        }
    }
    static LogFusionEndActionInfo(o)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && (o = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(o.cDu.Tru); this.A5("融合完成,生成" + o.DebugInfo()))
    }
    static LogResourceChangeActionInfo(o, t)
    {
        var e, r;
        Macro_1.NOT_SHIPPING_ENVIRONMENT && (e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(t.wSu); r = Number(MathUtils_1.MathUtils.LongToBigInt(t.RSu)); t = this.L9u(t.h5n); o = `${o.DebugInfo()}给${e.DebugInfo()}发放<color=Red>【${r.toString()}${t}】</color> `; this.A5(o))
    }
    static LogWageSettleActionInfo(o)
    {
        var t, e;
        Macro_1.NOT_SHIPPING_ENVIRONMENT && (e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(o.wSu); t = Number(MathUtils_1.MathUtils.LongToBigInt(o.RSu)); o = this.L9u(o.h5n); e = `${e.DebugInfo()}日薪发放<color=Red>【${t.toString()}${o}】</color> `; this.A5(e))
    }
    static L9u(o)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT ? o === Protocol_1.Aki.Protocol.jSu.Proto_UnitCoin ? "金币" : o === Protocol_1.Aki.Protocol.jSu.Proto_UnitDiamond ? "钻石" : "日薪" : StringUtils_1.EMPTY_STRING
    }
    static LogToyLevelUpActionInfo(o, t, e)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.A5(o.DebugInfo() + `玩具升级，等级：${t} -> ` + e)
    }
    static LogStageTributeChangeActionInfo(o)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.A5("阶段上供目标金币更改为：" + o)
    }
    static LogSelfDefineValueActionInfo(o, t, e, r)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.A5(o.DebugInfo() + `自定义数值更新，N:${t}, M:${e}, P:` + r)
    }
    static LogSacrificeActionInfo(o)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && this.A5(o.DebugInfo() + "发起献祭")
    }
    static LogEntityChangeActionInfo(o, t, e)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && (t = this.A9u(t); e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetEntity(e.Tru); o = "" + o.DebugInfo() + t + e.DebugInfo(); this.A5(o))
    }
    static A9u(o)
    {
        return Macro_1.NOT_SHIPPING_ENVIRONMENT ? o === Protocol_1.Aki.Protocol.VSu.Proto_UnitOpAdd ? "添加" : o === Protocol_1.Aki.Protocol.VSu.Proto_UnitOpRemove ? "移除" : o === Protocol_1.Aki.Protocol.VSu.Proto_UnitOpUpdate ? "更新" : "替换" : StringUtils_1.EMPTY_STRING
    }
    static A5(o)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && o !== StringUtils_1.EMPTY_STRING && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.ActionInfoList.push(o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFloroRanchDebugInfoRefresh), Log_1.Log.CheckInfo()) && Log_1.Log.Info("FloroRanchGamePlay", 59, o)
    }
}
exports.FloroRanchDebugLogUtil = FloroRanchDebugLogUtil;
//# sourceMappingURL=FloroRanchDebugLogUtil.js.map
