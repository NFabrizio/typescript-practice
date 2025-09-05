function process(val: unknown) { // unknown will warn that log() may not exist on val and forces you to add checks before calling it
    if (typeof val === 'object' && 
        !!val && 
        'log' in val && 
        typeof val.log === 'function'
    ) {
        val.log();
    }
}