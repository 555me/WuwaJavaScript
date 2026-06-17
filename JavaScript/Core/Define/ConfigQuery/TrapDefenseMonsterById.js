"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTrapDefenseMonsterById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TrapDefenseMonster_1 = require("../Config/TrapDefenseMonster"),
    DB = "db_trapdefense.db",
    FILE = "x.陷阱塔防活动_怪物.xlsx",
    TABLE = "TrapDefenseMonster",
    COMMAND = "select BinData from `TrapDefenseMonster` where Id=?",
    KEY_PREFIX = "TrapDefenseMonsterById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseMonsterById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseMonsterById.GetConfig"),
    CONFIG_STAT_PREFIX = "configTrapDefenseMonsterById.GetConfig(";
exports.configTrapDefenseMonsterById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            t = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var i = KEY_PREFIX + `#${e})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (f) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), t) {
                    const f = TrapDefenseMonster_1.TrapDefenseMonster.getRootAsTrapDefenseMonster(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrapDefenseMonsterById.js.map
