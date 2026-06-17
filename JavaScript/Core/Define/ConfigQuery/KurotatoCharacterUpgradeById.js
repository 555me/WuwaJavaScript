"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKurotatoCharacterUpgradeById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KurotatoCharacterUpgrade_1 = require("../Config/KurotatoCharacterUpgrade"),
    DB = "db_kurotato.db",
    FILE = "t.土豆兄弟_角色.xlsx",
    TABLE = "KurotatoCharacterUpgrade",
    COMMAND = "select BinData from `KurotatoCharacterUpgrade` where Id=?",
    KEY_PREFIX = "KurotatoCharacterUpgradeById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoCharacterUpgradeById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configKurotatoCharacterUpgradeById.GetConfig"),
    CONFIG_STAT_PREFIX = "configKurotatoCharacterUpgradeById.GetConfig(";
exports.configKurotatoCharacterUpgradeById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            r = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (r) {
            if (t) {
                var n = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (e) return a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (r = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                n = void 0;
                if ([r, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), r) {
                    const e = KurotatoCharacterUpgrade_1.KurotatoCharacterUpgrade
                        .getRootAsKurotatoCharacterUpgrade(new byte_buffer_1.ByteBuffer(new Uint8Array(n
                            .buffer)));
                    return t && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KurotatoCharacterUpgradeById.js.map
