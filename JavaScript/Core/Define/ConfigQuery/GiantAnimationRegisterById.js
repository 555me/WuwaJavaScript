"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configGiantAnimationRegisterById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
GiantAnimationRegister_1 = require("../Config/GiantAnimationRegister");
DB = "db_giantanimationregister.db";
FILE = "k.可视化编辑/c.Csv/j.巨人动画注册/*.csv*";
TABLE = "GiantAnimationRegister";
COMMAND = "select BinData from `GiantAnimationRegister` where Id=?";
KEY_PREFIX = "GiantAnimationRegisterById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGiantAnimationRegisterById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configGiantAnimationRegisterById.GetConfig");
CONFIG_STAT_PREFIX = "configGiantAnimationRegisterById.GetConfig(";
exports.configGiantAnimationRegisterById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (i; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`);
        o = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o)
        {
            if (n)
            {
                var e = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i]))
            {
                e = void 0;
                if ([o, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), o)
                {
                    const a = GiantAnimationRegister_1.GiantAnimationRegister.getRootAsGiantAnimationRegister(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (o = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GiantAnimationRegisterById.js.map
