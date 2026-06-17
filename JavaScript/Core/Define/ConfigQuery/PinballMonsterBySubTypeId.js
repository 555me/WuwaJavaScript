"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballMonsterBySubTypeId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballMonster_1 = require("../Config/PinballMonster"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_怪物.xlsx",
    TABLE = "PinballMonster",
    COMMAND = "select BinData from `PinballMonster` where SimpleCombatSubtypeId=?",
    KEY_PREFIX = "PinballMonsterBySubTypeId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballMonsterBySubTypeId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballMonsterBySubTypeId.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballMonsterBySubTypeId.GetConfig(";
exports.configPinballMonsterBySubTypeId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["SimpleCombatSubtypeId", o])) {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                        "SimpleCombatSubtypeId", o
                    ]), i) {
                    const a = PinballMonster_1.PinballMonster.getRootAsPinballMonster(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballMonsterBySubTypeId.js.map
