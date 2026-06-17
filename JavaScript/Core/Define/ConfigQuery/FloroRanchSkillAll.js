"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configFloroRanchSkillAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    FloroRanchSkill_1 = require("../Config/FloroRanchSkill"),
    DB = "db_flororanch.db",
    FILE = "f.弗洛洛牧场.xlsx",
    TABLE = "FloroRanchSkill",
    COMMAND = "select BinData from `FloroRanchSkill`",
    KEY_PREFIX = "FloroRanchSkillAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configFloroRanchSkillAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configFloroRanchSkillAll.GetConfigList");
exports.configFloroRanchSkillAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), n =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var i = KEY_PREFIX + ")";
                const l = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (l) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), l
            }
            const l = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !n)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = FloroRanchSkill_1.FloroRanchSkill.getRootAsFloroRanchSkill(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(t.buffer)));
                l.push(t)
            }
            return o && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, l, l.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=FloroRanchSkillAll.js.map
